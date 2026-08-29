import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Users, Bed, DollarSign } from "lucide-react";
import { Link } from "react-router-dom";

interface RoomCardProps {
  id: string;
  name: string;
  type: string;
  capacity: number;
  price: number;
  status: "available" | "occupied" | "maintenance";
  image: string;
  description: string;
}

const RoomCard = ({ id, name, type, capacity, price, status, image, description }: RoomCardProps) => {
  const statusColors = {
    available: "bg-green-500/10 text-green-700 border-green-500/20",
    occupied: "bg-red-500/10 text-red-700 border-red-500/20",
    maintenance: "bg-yellow-500/10 text-yellow-700 border-yellow-500/20",
  };

  return (
    <Card className="overflow-hidden transition-smooth hover:shadow-medium group">
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-56 object-cover transition-smooth group-hover:scale-105"
        />
        <Badge className={`absolute top-4 right-4 ${statusColors[status]}`}>
          {status.charAt(0).toUpperCase() + status.slice(1)}
        </Badge>
      </div>

      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-xl font-semibold mb-1">{name}</h3>
            <p className="text-sm text-muted-foreground">{type}</p>
          </div>
          <div className="flex items-center gap-1 text-accent font-bold text-lg">
            <DollarSign className="h-4 w-4" />
            {price}
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <p className="text-sm text-muted-foreground mb-4">{description}</p>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Users className="h-4 w-4" />
            <span>{capacity} guests</span>
          </div>
          <div className="flex items-center gap-1">
            <Bed className="h-4 w-4" />
            <span>King Bed</span>
          </div>
        </div>
      </CardContent>

      <CardFooter>
        <Link to="/booking" state={{ roomId: id, roomName: name, price }} className="w-full">
          <Button
            className="w-full transition-smooth"
            disabled={status !== "available"}
            variant={status === "available" ? "default" : "secondary"}
          >
            {status === "available" ? "Book Now" : "Not Available"}
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
};

export default RoomCard;
