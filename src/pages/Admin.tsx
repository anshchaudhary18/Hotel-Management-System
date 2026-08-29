import Navbar from "@/components/Navbar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { mockRooms, mockBookings } from "@/lib/mockData";
import { Building2, CalendarCheck, DollarSign, Users } from "lucide-react";

const Admin = () => {
  const stats = [
    {
      title: "Total Rooms",
      value: mockRooms.length,
      icon: Building2,
      color: "text-blue-600",
    },
    {
      title: "Available Rooms",
      value: mockRooms.filter(r => r.status === "available").length,
      icon: CalendarCheck,
      color: "text-green-600",
    },
    {
      title: "Total Bookings",
      value: mockBookings.length,
      icon: Users,
      color: "text-accent",
    },
    {
      title: "Revenue",
      value: `$${mockBookings.reduce((sum, b) => sum + b.totalPrice, 0)}`,
      icon: DollarSign,
      color: "text-green-600",
    },
  ];

  const statusColors = {
    available: "bg-green-500/10 text-green-700 border-green-500/20",
    occupied: "bg-red-500/10 text-red-700 border-red-500/20",
    maintenance: "bg-yellow-500/10 text-yellow-700 border-yellow-500/20",
    confirmed: "bg-blue-500/10 text-blue-700 border-blue-500/20",
    "checked-in": "bg-green-500/10 text-green-700 border-green-500/20",
    "checked-out": "bg-gray-500/10 text-gray-700 border-gray-500/20",
    cancelled: "bg-red-500/10 text-red-700 border-red-500/20",
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-24 pb-12">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
            <p className="text-muted-foreground">Manage your hotel operations</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card key={index} className="shadow-soft">
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">{stat.title}</p>
                        <p className="text-3xl font-bold">{stat.value}</p>
                      </div>
                      <Icon className={`h-12 w-12 ${stat.color} opacity-80`} />
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Tabs */}
          <Tabs defaultValue="rooms" className="space-y-6">
            <TabsList className="grid w-full max-w-md grid-cols-2">
              <TabsTrigger value="rooms">Rooms</TabsTrigger>
              <TabsTrigger value="bookings">Bookings</TabsTrigger>
            </TabsList>

            <TabsContent value="rooms">
              <Card>
                <CardHeader>
                  <CardTitle>Room Management</CardTitle>
                  <CardDescription>View and manage all hotel rooms</CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Room Name</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Capacity</TableHead>
                        <TableHead>Price</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {mockRooms.map((room) => (
                        <TableRow key={room.id}>
                          <TableCell className="font-medium">{room.name}</TableCell>
                          <TableCell>{room.type}</TableCell>
                          <TableCell>{room.capacity} guests</TableCell>
                          <TableCell>${room.price}/night</TableCell>
                          <TableCell>
                            <Badge className={statusColors[room.status]}>
                              {room.status}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="bookings">
              <Card>
                <CardHeader>
                  <CardTitle>Booking Management</CardTitle>
                  <CardDescription>View and manage all bookings</CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Booking ID</TableHead>
                        <TableHead>Guest Name</TableHead>
                        <TableHead>Room</TableHead>
                        <TableHead>Check-in</TableHead>
                        <TableHead>Check-out</TableHead>
                        <TableHead>Total</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {mockBookings.map((booking) => (
                        <TableRow key={booking.id}>
                          <TableCell className="font-medium">{booking.id}</TableCell>
                          <TableCell>{booking.guestName}</TableCell>
                          <TableCell>{booking.roomName}</TableCell>
                          <TableCell>{booking.checkIn}</TableCell>
                          <TableCell>{booking.checkOut}</TableCell>
                          <TableCell>${booking.totalPrice}</TableCell>
                          <TableCell>
                            <Badge className={statusColors[booking.status]}>
                              {booking.status}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default Admin;
