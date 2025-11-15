import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Clock, CheckCircle2, QrCode, Shield, Zap, LogOut, User } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { ChatBot } from "@/components/ChatBot";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const Home = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [language, setLanguage] = useState("fr");
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user || null);
    };
    checkUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_, session) => {
      setUser(session?.user || null);
    });

    return () => subscription.unsubscribe();
  }, []);


  const handleSignOut = async () => {
    await supabase.auth.signOut();
    toast({
      title: language === "wo" ? "Génn" : "Déconnexion",
      description: language === "wo" ? "Yow génn na ci service bi" : "Vous êtes déconnecté",
    });
  };

  const features = [
    {
      icon: Clock,
      title: language === "wo" ? "Gain ci waxtu" : "Gain de temps",
      description: language === "wo" ? "Taxaw ci file yi ci mairie" : "Évitez les files d'attente à la mairie",
    },
    {
      icon: CheckCircle2,
      title: language === "wo" ? "Suivi ci waxtu réel" : "Suivi en temps réel",
      description: language === "wo" ? "Xool avancement demande bi" : "Suivez l'avancement de votre demande",
    },
    {
      icon: QrCode,
      title: "QR Code",
      description: language === "wo" ? "Jël gaw ak sa code bu yewul" : "Retrait rapide avec votre code unique",
    },
    {
      icon: Shield,
      title: language === "wo" ? "Sëkk" : "Sécurisé",
      description: language === "wo" ? "Sa données yi dañu leen gëm" : "Vos données sont protégées",
    },
  ];

  const services = [
    {
      icon: FileText,
      title: language === "wo" ? "Extrait de naissance" : "Extrait de naissance",
      description: language === "wo" ? "Demande extrait de naissance ci benn clik" : "Demande d'extrait de naissance en quelques clics",
    },
    {
      icon: FileText,
      title: language === "wo" ? "Certificat de résidence" : "Certificat de résidence",
      description: language === "wo" ? "Jëlatu gaw sa certificat" : "Obtention rapide de votre certificat",
    },
    {
      icon: FileText,
      title: language === "wo" ? "Acte de mariage" : "Acte de mariage",
      description: language === "wo" ? "Demande bu yomb acte de mariage" : "Demande simplifiée d'acte de mariage",
    },
    {
      icon: FileText,
      title: language === "wo" ? "Yeneeni documents" : "Autres documents",
      description: language === "wo" ? "Ay documents administratifs yu ñeew" : "Divers documents administratifs disponibles",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-hero">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50 animate-fade-in">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">Yeumbeul Digital Services</h1>
              <p className="text-xs text-muted-foreground">
                {language === "wo" ? "Commune Yeumbeul Sud" : "Commune de Yeumbeul Sud"}
              </p>
            </div>
          </div>
          <div className="flex gap-3 items-center">
            <LanguageSwitcher currentLanguage={language} onLanguageChange={setLanguage} />
            {user ? (
              <>
                <Button variant="ghost" size="sm" onClick={() => navigate("/dashboard")}>
                  <User className="w-4 h-4 mr-2" />
                  {language === "wo" ? "Sama demandes" : "Mes demandes"}
                </Button>
                <Button variant="ghost" size="sm" onClick={handleSignOut}>
                  <LogOut className="w-4 h-4 mr-2" />
                  {language === "wo" ? "Génn" : "Déconnexion"}
                </Button>
                <Button onClick={() => navigate("/request")}>
                  {language === "wo" ? "Demande bu bees" : "Nouvelle demande"}
                </Button>
              </>
            ) : (
              <Button onClick={() => navigate("/auth")}>
                {language === "wo" ? "Dugg / Bind" : "Connexion / Inscription"}
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-6 animate-slide-in">
            {language === "wo" 
              ? "Sa documents administratif yi" 
              : "Vos documents administratifs"}
            <span className="block bg-gradient-primary bg-clip-text text-transparent">
              {language === "wo" ? "ci benn clik" : "en quelques clics"}
            </span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            {language === "wo"
              ? "Def sa pré-demandes ci internet te jël notification bu dem sa document bi amul. Taxaw bu yeungale ci guichet !"
              : "Effectuez vos pré-demandes de documents en ligne et recevez une notification lorsque votre document est prêt. Plus besoin d'attendre au guichet !"}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="text-lg hover:scale-105 transition-transform duration-300" 
              onClick={() => user ? navigate("/request") : navigate("/auth")}
            >
              {language === "wo" ? "Def demande" : "Faire une demande"}
              <FileText className="ml-2 w-5 h-5" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-lg hover:scale-105 transition-transform duration-300" 
              onClick={() => user ? navigate("/track") : navigate("/auth")}
            >
              {language === "wo" ? "Suivi sama demande" : "Suivre ma demande"}
              <QrCode className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="container mx-auto px-4 py-16 bg-background/50 animate-fade-in">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-12 text-foreground animate-slide-in">
            {language === "wo" ? "Services yu ñu am" : "Services disponibles"}
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <Card
                key={index}
                className="hover:shadow-lg hover:scale-105 hover:-translate-y-1 transition-all duration-300 cursor-pointer border-border hover:border-primary/50"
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
      <section className="container mx-auto px-4 py-16 animate-fade-in">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-12 text-foreground animate-slide-in">
            {language === "wo" ? "Njariñ yu bees" : "Pourquoi choisir nos services ?"}
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center hover:scale-105 transition-transform duration-300">
                <div className="w-16 h-16 rounded-2xl bg-gradient-primary mx-auto mb-4 flex items-center justify-center shadow-md hover:shadow-lg transition-shadow duration-300">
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

      <ChatBot language={language} />
    </div>
  );
};

export default Home;
