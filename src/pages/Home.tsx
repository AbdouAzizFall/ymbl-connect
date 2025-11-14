import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Clock, CheckCircle2, QrCode, Shield, Zap } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  const services = [
    {
      icon: FileText,
      title: "Extrait de naissance",
      description: "Demande d'extrait de naissance en quelques clics",
    },
    {
      icon: FileText,
      title: "Certificat de résidence",
      description: "Obtention rapide de votre certificat",
    },
    {
      icon: FileText,
      title: "Acte de mariage",
      description: "Demande simplifiée d'acte de mariage",
    },
    {
      icon: FileText,
      title: "Autres documents",
      description: "Divers documents administratifs disponibles",
    },
  ];

  const features = [
    {
      icon: Clock,
      title: "Gain de temps",
      description: "Évitez les files d'attente à la mairie",
    },
    {
      icon: CheckCircle2,
      title: "Suivi en temps réel",
      description: "Suivez l'avancement de votre demande",
    },
    {
      icon: QrCode,
      title: "QR Code",
      description: "Retrait rapide avec votre code unique",
    },
    {
      icon: Shield,
      title: "Sécurisé",
      description: "Vos données sont protégées",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-hero">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">Yeumbeul Digital Services</h1>
              <p className="text-xs text-muted-foreground">Commune de Yeumbeul Sud</p>
            </div>
          </div>
          <div className="flex gap-3">
            <Button variant="ghost" onClick={() => navigate("/dashboard")}>
              Mes demandes
            </Button>
            <Button onClick={() => navigate("/request")}>
              Nouvelle demande
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
            Vos documents administratifs
            <span className="block bg-gradient-primary bg-clip-text text-transparent">
              en quelques clics
            </span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Effectuez vos pré-demandes de documents en ligne et recevez une notification
            lorsque votre document est prêt. Plus besoin d'attendre au guichet !
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg" onClick={() => navigate("/request")}>
              Faire une demande
              <FileText className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="text-lg" onClick={() => navigate("/track")}>
              Suivre ma demande
              <QrCode className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="container mx-auto px-4 py-16 bg-background/50">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-12 text-foreground">
            Documents disponibles
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <Card
                key={index}
                className="hover:shadow-lg transition-all duration-300 cursor-pointer border-border hover:border-primary/50"
                onClick={() => navigate("/request")}
              >
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <service.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{service.title}</CardTitle>
                  <CardDescription>{service.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-12 text-foreground">
            Pourquoi utiliser notre service ?
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 rounded-2xl bg-gradient-primary mx-auto mb-4 flex items-center justify-center shadow-md">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-xl font-semibold mb-2 text-foreground">{feature.title}</h4>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16 mb-16">
        <Card className="max-w-4xl mx-auto bg-gradient-primary border-0 text-white shadow-lg">
          <CardContent className="p-8 md:p-12 text-center">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              Prêt à simplifier vos démarches ?
            </h3>
            <p className="text-lg mb-8 opacity-90">
              Rejoignez les centaines de citoyens qui ont déjà gagné du temps avec notre plateforme
            </p>
            <Button
              size="lg"
              variant="secondary"
              className="text-lg"
              onClick={() => navigate("/request")}
            >
              Commencer maintenant
            </Button>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card/30 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-muted-foreground">
            <p className="mb-2">© 2024 Yeumbeul Digital Services - Commune de Yeumbeul Sud</p>
            <p className="text-sm">New Deal Technologique - Modernisation des services publics</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
