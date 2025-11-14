import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, CheckCircle2, Clock, FileText, QrCode, Download } from "lucide-react";
import QRCode from "react-qr-code";

const TrackRequest = () => {
  const navigate = useNavigate();
  const [requestId, setRequestId] = useState("");

  useEffect(() => {
    const id = localStorage.getItem("currentRequestId") || "";
    setRequestId(id);
  }, []);

  const mockRequest = {
    id: requestId,
    type: "Extrait de naissance",
    status: "in_progress",
    submittedDate: new Date().toLocaleDateString("fr-FR"),
    estimatedDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString("fr-FR"),
    applicant: "Amadou Diop",
  };

  const statusConfig = {
    pending: { label: "En attente", color: "bg-warning", icon: Clock },
    in_progress: { label: "En cours de traitement", color: "bg-info", icon: FileText },
    ready: { label: "Prêt à retirer", color: "bg-success", icon: CheckCircle2 },
    completed: { label: "Récupéré", color: "bg-muted", icon: CheckCircle2 },
  };

  const timeline = [
    {
      status: "submitted",
      label: "Demande soumise",
      date: mockRequest.submittedDate,
      completed: true,
    },
    {
      status: "verified",
      label: "Vérification des informations",
      date: mockRequest.submittedDate,
      completed: true,
    },
    {
      status: "processing",
      label: "Traitement en cours",
      date: "En cours",
      completed: true,
      current: true,
    },
    {
      status: "ready",
      label: "Document prêt",
      date: mockRequest.estimatedDate,
      completed: false,
    },
  ];

  const currentStatus = statusConfig[mockRequest.status as keyof typeof statusConfig];
  const StatusIcon = currentStatus.icon;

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

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Suivi de votre demande
          </h1>
          <p className="text-muted-foreground">
            Consultez l'état d'avancement de votre demande en temps réel
          </p>
        </div>

        <div className="grid gap-6 mb-6">
          {/* Status Card */}
          <Card className="shadow-lg border-border">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-2xl mb-2">
                    {mockRequest.type}
                  </CardTitle>
                  <CardDescription className="text-base">
                    Référence: <span className="font-mono font-semibold">{mockRequest.id}</span>
                  </CardDescription>
                </div>
                <Badge className={`${currentStatus.color} text-white gap-2 px-4 py-2`}>
                  <StatusIcon className="w-4 h-4" />
                  {currentStatus.label}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Timeline */}
              <div className="space-y-4">
                <h3 className="font-semibold text-foreground flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  État d'avancement
                </h3>
                <div className="space-y-4 ml-2">
                  {timeline.map((item, index) => (
                    <div key={index} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div
                          className={`w-4 h-4 rounded-full ${
                            item.completed
                              ? "bg-success"
                              : item.current
                              ? "bg-info animate-pulse"
                              : "bg-muted"
                          }`}
                        />
                        {index < timeline.length - 1 && (
                          <div
                            className={`w-0.5 h-12 ${
                              item.completed ? "bg-success" : "bg-muted"
                            }`}
                          />
                        )}
                      </div>
                      <div className="flex-1 pb-8">
                        <p className={`font-medium ${item.current ? "text-info" : "text-foreground"}`}>
                          {item.label}
                        </p>
                        <p className="text-sm text-muted-foreground">{item.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Info */}
              <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Date de soumission</span>
                  <span className="font-medium text-foreground">{mockRequest.submittedDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Date estimée de disponibilité</span>
                  <span className="font-medium text-foreground">{mockRequest.estimatedDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Demandeur</span>
                  <span className="font-medium text-foreground">{mockRequest.applicant}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* QR Code Card */}
          <Card className="shadow-lg border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <QrCode className="w-5 h-5 text-primary" />
                Votre QR Code de retrait
              </CardTitle>
              <CardDescription>
                Présentez ce code au guichet pour récupérer votre document rapidement
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-4">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <QRCode value={mockRequest.id} size={200} />
              </div>
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-4">
                  Code de référence: <span className="font-mono font-semibold">{mockRequest.id}</span>
                </p>
                <Button variant="outline" className="gap-2">
                  <Download className="w-4 h-4" />
                  Télécharger le QR Code
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Help Card */}
          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="p-6">
              <h3 className="font-semibold text-foreground mb-2">Besoin d'aide ?</h3>
              <p className="text-muted-foreground mb-4">
                Si vous avez des questions concernant votre demande, n'hésitez pas à contacter
                la mairie de Yeumbeul Sud.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button variant="outline">
                  Contacter la mairie
                </Button>
                <Button variant="ghost" onClick={() => navigate("/dashboard")}>
                  Voir toutes mes demandes
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default TrackRequest;
