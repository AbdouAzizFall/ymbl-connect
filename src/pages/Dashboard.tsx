import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, FileText, Plus, Clock, CheckCircle2, Eye } from "lucide-react";

const Dashboard = () => {
  const navigate = useNavigate();

  const mockRequests = [
    {
      id: "REQ-001",
      type: "Extrait de naissance",
      status: "ready",
      date: "15/01/2024",
    },
    {
      id: "REQ-002",
      type: "Certificat de résidence",
      status: "in_progress",
      date: "18/01/2024",
    },
    {
      id: "REQ-003",
      type: "Acte de mariage",
      status: "pending",
      date: "20/01/2024",
    },
  ];

  const statusConfig = {
    pending: { label: "En attente", color: "bg-warning text-warning-foreground" },
    in_progress: { label: "En cours", color: "bg-info text-white" },
    ready: { label: "Prêt", color: "bg-success text-white" },
    completed: { label: "Récupéré", color: "bg-muted text-muted-foreground" },
  };

  return (
    <div className="min-h-screen bg-gradient-hero">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <Button
            variant="ghost"
            onClick={() => navigate("/")}
            className="gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Retour à l'accueil
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                Mes demandes
              </h1>
              <p className="text-muted-foreground">
                Gérez et suivez toutes vos demandes de documents
              </p>
            </div>
            <Button onClick={() => navigate("/request")} className="gap-2">
              <Plus className="w-4 h-4" />
              Nouvelle demande
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="border-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total</p>
                  <p className="text-3xl font-bold text-foreground">3</p>
                </div>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <FileText className="w-6 h-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">En cours</p>
                  <p className="text-3xl font-bold text-foreground">2</p>
                </div>
                <div className="w-12 h-12 rounded-lg bg-info/10 flex items-center justify-center">
                  <Clock className="w-6 h-6 text-info" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Prêts</p>
                  <p className="text-3xl font-bold text-foreground">1</p>
                </div>
                <div className="w-12 h-12 rounded-lg bg-success/10 flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-success" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Requests List */}
        <Card className="shadow-lg border-border">
          <CardHeader>
            <CardTitle>Historique des demandes</CardTitle>
            <CardDescription>
              Cliquez sur une demande pour voir les détails et le suivi
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockRequests.map((request) => (
                <Card
                  key={request.id}
                  className="border-border hover:shadow-md transition-all cursor-pointer"
                  onClick={() => navigate("/track")}
                >
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-4 flex-1">
                        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                          <FileText className="w-6 h-6 text-primary" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-foreground mb-1">
                            {request.type}
                          </h3>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span className="font-mono">{request.id}</span>
                            <span>•</span>
                            <span>{request.date}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge
                          className={statusConfig[request.status as keyof typeof statusConfig].color}
                        >
                          {statusConfig[request.status as keyof typeof statusConfig].label}
                        </Badge>
                        <Button variant="ghost" size="icon">
                          <Eye className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
