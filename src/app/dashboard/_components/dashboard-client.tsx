"use client";

import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type WorkoutData = {
  id: number;
  name: string | null;
  startedAt: string | null;
  completedAt: string | null;
  exercises: {
    name: string;
    sets: { setNumber: number; reps: number | null; weight: string | null }[];
  }[];
};

// date-fns "do MMM yyyy" format (e.g. "1st Mar 2026")
function formatDate(dateStr: string): string {
  const date = new Date(`${dateStr}T00:00:00`);
  const day = date.getDate();
  const month = date.toLocaleString("en-US", { month: "short" });
  const year = date.getFullYear();
  const suffix =
    day % 10 === 1 && day !== 11
      ? "st"
      : day % 10 === 2 && day !== 12
      ? "nd"
      : day % 10 === 3 && day !== 13
      ? "rd"
      : "th";
  return `${day}${suffix} ${month} ${year}`;
}

export function DashboardClient({
  workouts,
  selectedDate,
}: {
  workouts: WorkoutData[];
  selectedDate: string;
}) {
  const router = useRouter();

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Dashboard</h1>
      </div>

      {/* Date Picker */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="date-picker"
              className="text-sm font-medium text-foreground"
            >
              Viewing workouts for
            </label>
            <div className="flex items-center gap-3">
              <input
                id="date-picker"
                type="date"
                value={selectedDate}
                onChange={(e) =>
                  router.push(`/dashboard?date=${e.target.value}`)
                }
                className="border border-input rounded-md px-3 py-2 text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <span className="text-sm text-muted-foreground">
                {formatDate(selectedDate)}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Workout List */}
      {workouts.length === 0 ? (
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground text-center py-8">
              No workouts logged for this date.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {workouts.map((workout) => (
            <Card key={workout.id}>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">
                    {workout.name ?? "Workout"}
                  </CardTitle>
                  {workout.completedAt && (
                    <Badge variant="secondary">Completed</Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                {workout.exercises.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    No exercises recorded.
                  </p>
                ) : (
                  <div className="space-y-5">
                    {workout.exercises.map((exercise, i) => (
                      <div key={i}>
                        <p className="text-sm font-medium mb-2">
                          {exercise.name}
                        </p>
                        {exercise.sets.length > 0 && (
                          <table className="text-sm w-full">
                            <thead>
                              <tr className="text-left text-muted-foreground border-b">
                                <th className="pb-1 pr-6 font-normal">Set</th>
                                <th className="pb-1 pr-6 font-normal">Weight</th>
                                <th className="pb-1 font-normal">Reps</th>
                              </tr>
                            </thead>
                            <tbody>
                              {exercise.sets.map((set) => (
                                <tr
                                  key={set.setNumber}
                                  className="border-b border-border/50 last:border-0"
                                >
                                  <td className="py-1.5 pr-6 text-muted-foreground">
                                    {set.setNumber}
                                  </td>
                                  <td className="py-1.5 pr-6">
                                    {set.weight ? `${set.weight} lbs` : "—"}
                                  </td>
                                  <td className="py-1.5">{set.reps ?? "—"}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
