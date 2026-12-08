import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { TrainingEvent } from "@/lib/api/types";

const dateFormat = new Intl.DateTimeFormat("es-ES", {
  weekday: "short", day: "numeric", month: "short",
  hour: "2-digit", minute: "2-digit", timeZone: "Atlantic/Canary",
});

export function EventCard({ event }: { event: TrainingEvent }) {
  const limitedSpots = event.availableSpots <= 5;

  return (
    <Link href={`/events/${event.id}`}>
      <Card className="h-full transition-shadow hover:shadow-md">
        <CardContent className="space-y-3 p-5">
          <div className="flex items-center justify-between">
            <Badge variant="secondary">{event.discipline}</Badge>
            {limitedSpots && <Badge variant="destructive">Quedan {event.availableSpots}</Badge>}
          </div>
          <p className="font-semibold">{event.title}</p>
          <p className="text-sm text-muted-foreground">
            {dateFormat.format(new Date(event.date))} · {event.area}
          </p>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">con {event.coachName}</span>
            <span className="font-semibold">{event.price} €</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
