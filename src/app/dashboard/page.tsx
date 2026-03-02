import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { workouts, workoutExercises, exercises, sets } from "@/db/schema";
import { eq, and, sql } from "drizzle-orm";
import { DashboardClient } from "./_components/dashboard-client";

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ date?: string }>;
}) {
  const { userId } = await auth();
  if (!userId) redirect("/");

  const params = await searchParams;
  const selectedDate = params.date ?? new Date().toISOString().split("T")[0];

  const rows = await db
    .select({
      workoutId: workouts.id,
      workoutName: workouts.name,
      startedAt: workouts.startedAt,
      completedAt: workouts.completedAt,
      exerciseName: exercises.name,
      exerciseOrder: workoutExercises.order,
      workoutExerciseId: workoutExercises.id,
      setNumber: sets.setNumber,
      reps: sets.reps,
      weight: sets.weight,
    })
    .from(workouts)
    .leftJoin(workoutExercises, eq(workoutExercises.workoutId, workouts.id))
    .leftJoin(exercises, eq(exercises.id, workoutExercises.exerciseId))
    .leftJoin(sets, eq(sets.workoutExerciseId, workoutExercises.id))
    .where(
      and(
        eq(workouts.userId, userId),
        eq(sql`${workouts.createdAt}::date`, sql`${selectedDate}::date`)
      )
    );

  const workoutMap = new Map<
    number,
    {
      id: number;
      name: string | null;
      startedAt: Date | null;
      completedAt: Date | null;
      exercises: Map<
        number,
        {
          name: string;
          order: number;
          sets: { setNumber: number; reps: number | null; weight: string | null }[];
        }
      >;
    }
  >();

  for (const row of rows) {
    if (!workoutMap.has(row.workoutId)) {
      workoutMap.set(row.workoutId, {
        id: row.workoutId,
        name: row.workoutName,
        startedAt: row.startedAt,
        completedAt: row.completedAt,
        exercises: new Map(),
      });
    }
    const workout = workoutMap.get(row.workoutId)!;

    if (row.workoutExerciseId && row.exerciseName) {
      if (!workout.exercises.has(row.workoutExerciseId)) {
        workout.exercises.set(row.workoutExerciseId, {
          name: row.exerciseName,
          order: row.exerciseOrder!,
          sets: [],
        });
      }
      if (row.setNumber !== null) {
        workout.exercises.get(row.workoutExerciseId)!.sets.push({
          setNumber: row.setNumber,
          reps: row.reps,
          weight: row.weight,
        });
      }
    }
  }

  const workoutData = Array.from(workoutMap.values()).map((w) => ({
    id: w.id,
    name: w.name,
    startedAt: w.startedAt?.toISOString() ?? null,
    completedAt: w.completedAt?.toISOString() ?? null,
    exercises: Array.from(w.exercises.values())
      .sort((a, b) => a.order - b.order)
      .map((e) => ({
        name: e.name,
        sets: e.sets.sort((a, b) => a.setNumber - b.setNumber),
      })),
  }));

  return <DashboardClient workouts={workoutData} selectedDate={selectedDate} />;
}
