import Navbar from "@/components/Navbar";
import RoomCard from "@/components/RoomCard";
import { mockRooms } from "@/lib/mockData";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const Rooms = () => {
  const [filter, setFilter] = useState<string>("all");

  const filteredRooms = filter === "all" 
    ? mockRooms 
    : mockRooms.filter(room => room.type.toLowerCase() === filter.toLowerCase());

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-24 pb-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold mb-4">Our Rooms</h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Choose from our selection of beautifully designed rooms and suites
            </p>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {["all", "standard", "deluxe", "suite"].map((type) => (
              <Button
                key={type}
                variant={filter === type ? "default" : "outline"}
                onClick={() => setFilter(type)}
                className="transition-smooth"
              >
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </Button>
            ))}
          </div>

          {/* Rooms Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRooms.map((room) => (
              <RoomCard key={room.id} {...room} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Rooms;
