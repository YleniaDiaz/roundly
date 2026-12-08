import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { Coach } from "@/lib/api/types";

export function CoachCard({ coach }: { coach: Coach }) {
  const initialsName = coach.name.split(" ").map((p) => p[0]).join("").slice(0, 2);

  return (
    <Link href={`/coaches/${coach.id}`}>
      <Card className="h-full transition-shadow hover:shadow-md">
        <CardContent className="space-y-3 p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground font-semibold">
              {initialsName}
            </div>
            <div>
              <p className="font-semibold">{coach.name}</p>
              <p className="text-sm text-muted-foreground">{coach.area}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-1">
            {coach.disciplines.map((d) => <Badge key={d} variant="secondary">{d}</Badge>)}
            {coach.verified && <Badge>Verificado</Badge>}
          </div>

          <div className="flex items-center justify-between text-sm">
            <span>★ {coach.score.toFixed(1)} ({coach.reviewsCount})</span>
            <span className="font-semibold">{coach.hourPrice} €/h</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
