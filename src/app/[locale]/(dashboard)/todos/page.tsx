"use client";

import { useTodos } from "@/hooks/useTodos";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { CheckCircle2, Circle } from "lucide-react";

export default function TodosPage() {
  const { data: todos, isLoading, isError } = useTodos();

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Todos</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Fetched from{" "}
          <a
            href="https://jsonplaceholder.typicode.com/todos"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-foreground transition-colors"
          >
            jsonplaceholder.typicode.com
          </a>
        </p>
      </div>

      {isError && (
        <div className="rounded-md border border-destructive/50 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          Failed to load todos. Please try again.
        </div>
      )}

      <div className="rounded-lg border divide-y overflow-hidden">
        {isLoading
          ? Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="flex items-center gap-3 px-4 py-3">
                <Skeleton className="size-5 rounded-full shrink-0" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-5 w-16 ml-auto rounded-full" />
              </div>
            ))
          : todos?.map((todo) => (
              <div
                key={todo.id}
                className="flex items-center gap-3 px-4 py-3 hover:bg-muted/40 transition-colors"
              >
                {todo.completed ? (
                  <CheckCircle2 className="size-5 text-green-500 shrink-0" />
                ) : (
                  <Circle className="size-5 text-muted-foreground shrink-0" />
                )}

                <span
                  className={`flex-1 text-sm ${
                    todo.completed
                      ? "line-through text-muted-foreground"
                      : "text-foreground"
                  }`}
                >
                  {todo.title}
                </span>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-xs text-muted-foreground">
                    #{todo.id}
                  </span>
                  <Badge
                    variant={todo.completed ? "default" : "secondary"}
                    className="text-xs"
                  >
                    {todo.completed ? "Done" : "Pending"}
                  </Badge>
                </div>
              </div>
            ))}
      </div>

      {!isLoading && todos && (
        <p className="text-xs text-muted-foreground text-right">
          {todos.filter((t) => t.completed).length} / {todos.length} completed
        </p>
      )}
    </div>
  );
}
