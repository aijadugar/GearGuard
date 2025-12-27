import { useState } from 'react';
import { useData } from '@/context/DataContext';
import { AppLayout } from '@/components/layout/AppLayout';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { MaintenanceTeam, User } from '@/types';
import { Plus, Users, Edit } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

export default function Teams() {
  const { teams, users } = useData();
  const [selectedTeam, setSelectedTeam] = useState<MaintenanceTeam | null>(null);

  const technicians = users.filter(u => u.role === 'Technician');

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Maintenance Teams</h1>
            <p className="mt-1 text-muted-foreground">
              Manage your maintenance teams and technicians
            </p>
          </div>
        </div>

        {/* Teams Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {teams.map((team) => (
            <div 
              key={team.id} 
              className="card-industrial p-6 cursor-pointer hover:border-primary/50 transition-all"
              onClick={() => setSelectedTeam(team)}
            >
              <div className="flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/20">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <Button variant="ghost" size="icon">
                  <Edit className="h-4 w-4" />
                </Button>
              </div>
              
              <h3 className="mt-4 text-lg font-semibold">{team.name}</h3>
              <p className="text-sm text-muted-foreground mt-1">
                {team.members.length} member{team.members.length !== 1 ? 's' : ''}
              </p>
              
              <div className="mt-4 flex flex-wrap gap-2">
                {team.members.map((member) => (
                  <div key={member.id} className="flex items-center gap-2">
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-secondary">
                      <span className="text-xs font-medium">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <span className="text-sm">{member.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* All Technicians */}
        <div className="card-industrial">
          <div className="border-b border-border p-4">
            <h2 className="text-lg font-semibold">All Technicians</h2>
          </div>
          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Teams</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {technicians.map((tech) => {
                const techTeams = teams.filter(t => 
                  t.members.some(m => m.id === tech.id)
                );
                
                return (
                  <TableRow key={tech.id} className="border-border">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/20">
                          <span className="text-sm font-medium text-primary">
                            {tech.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <span className="font-medium">{tech.name}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{tech.email}</TableCell>
                    <TableCell>
                      <Badge variant="secondary">{tech.role}</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {techTeams.map((team) => (
                          <Badge key={team.id} variant="outline">{team.name}</Badge>
                        ))}
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Team Details Dialog */}
      <Dialog open={!!selectedTeam} onOpenChange={() => setSelectedTeam(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Team Details</DialogTitle>
          </DialogHeader>
          {selectedTeam && (
            <div className="space-y-4">
              <div>
                <Label>Team Name</Label>
                <Input value={selectedTeam.name} readOnly className="mt-1.5" />
              </div>
              
              <div>
                <Label>Team Members</Label>
                <div className="mt-2 space-y-2">
                  {selectedTeam.members.map((member) => (
                    <div 
                      key={member.id}
                      className="flex items-center gap-3 rounded-lg border border-border bg-muted/30 p-3"
                    >
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/20">
                        <span className="text-sm font-medium text-primary">
                          {member.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium">{member.name}</p>
                        <p className="text-sm text-muted-foreground">{member.email}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="flex justify-end pt-4 border-t border-border">
                <Button variant="outline" onClick={() => setSelectedTeam(null)}>
                  Close
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </AppLayout>
  );
}
