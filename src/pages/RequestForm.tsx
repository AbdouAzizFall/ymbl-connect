import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, FileText, Upload, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const RequestForm = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    documentType: "",
    fullName: "",
    dateOfBirth: "",
    placeOfBirth: "",
    phone: "",
    email: "",
    address: "",
    reason: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simuler la création d'une demande
    const requestId = `REQ-${Date.now()}`;
    localStorage.setItem("currentRequestId", requestId);
    
    toast({
      title: "Demande enregistrée !",
      description: "Vous allez recevoir une notification lorsque votre document sera prêt.",
    });
    
    navigate("/track");
  };

  const documentTypes = [
    { value: "birth_certificate", label: "Extrait de naissance" },
    { value: "residence_certificate", label: "Certificat de résidence" },
    { value: "marriage_certificate", label: "Acte de mariage" },
    { value: "death_certificate", label: "Acte de décès" },
    { value: "other", label: "Autre document" },
  ];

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

      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Nouvelle demande de document
          </h1>
          <p className="text-muted-foreground">
            Remplissez ce formulaire pour effectuer votre pré-demande
          </p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8 flex items-center justify-center gap-4">
          <div className={`flex items-center gap-2 ${step >= 1 ? "text-primary" : "text-muted-foreground"}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 1 ? "bg-primary text-white" : "bg-muted"}`}>
              1
            </div>
            <span className="hidden sm:inline">Type de document</span>
          </div>
          <div className={`w-12 h-1 ${step >= 2 ? "bg-primary" : "bg-muted"}`} />
          <div className={`flex items-center gap-2 ${step >= 2 ? "text-primary" : "text-muted-foreground"}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 2 ? "bg-primary text-white" : "bg-muted"}`}>
              2
            </div>
            <span className="hidden sm:inline">Informations</span>
          </div>
          <div className={`w-12 h-1 ${step >= 3 ? "bg-primary" : "bg-muted"}`} />
          <div className={`flex items-center gap-2 ${step >= 3 ? "text-primary" : "text-muted-foreground"}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 3 ? "bg-primary text-white" : "bg-muted"}`}>
              3
            </div>
            <span className="hidden sm:inline">Confirmation</span>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <Card className="shadow-lg border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary" />
                {step === 1 && "Sélectionnez le type de document"}
                {step === 2 && "Vos informations personnelles"}
                {step === 3 && "Vérification et envoi"}
              </CardTitle>
              <CardDescription>
                {step === 1 && "Choisissez le document administratif dont vous avez besoin"}
                {step === 2 && "Remplissez vos informations pour finaliser la demande"}
                {step === 3 && "Vérifiez vos informations avant de soumettre"}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {step === 1 && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="documentType">Type de document *</Label>
                    <Select
                      value={formData.documentType}
                      onValueChange={(value) => setFormData({ ...formData, documentType: value })}
                    >
                      <SelectTrigger id="documentType">
                        <SelectValue placeholder="Sélectionnez un document" />
                      </SelectTrigger>
                      <SelectContent>
                        {documentTypes.map((type) => (
                          <SelectItem key={type.value} value={type.value}>
                            {type.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="reason">Motif de la demande</Label>
                    <Textarea
                      id="reason"
                      placeholder="Indiquez le motif de votre demande (optionnel)"
                      value={formData.reason}
                      onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                      rows={3}
                    />
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="fullName">Nom complet *</Label>
                      <Input
                        id="fullName"
                        placeholder="Prénom et nom"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="dateOfBirth">Date de naissance *</Label>
                      <Input
                        id="dateOfBirth"
                        type="date"
                        value={formData.dateOfBirth}
                        onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="placeOfBirth">Lieu de naissance *</Label>
                    <Input
                      id="placeOfBirth"
                      placeholder="Ville, pays"
                      value={formData.placeOfBirth}
                      onChange={(e) => setFormData({ ...formData, placeOfBirth: e.target.value })}
                      required
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Téléphone *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+221 XX XXX XX XX"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="votre@email.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address">Adresse actuelle *</Label>
                    <Textarea
                      id="address"
                      placeholder="Votre adresse complète"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      required
                      rows={2}
                    />
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-6">
                  <div className="bg-muted/50 rounded-lg p-6 space-y-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-success mt-0.5" />
                      <div>
                        <p className="font-medium text-foreground">Type de document</p>
                        <p className="text-muted-foreground">
                          {documentTypes.find((t) => t.value === formData.documentType)?.label}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-success mt-0.5" />
                      <div>
                        <p className="font-medium text-foreground">Informations personnelles</p>
                        <p className="text-muted-foreground">{formData.fullName}</p>
                        <p className="text-sm text-muted-foreground">
                          Né(e) le {formData.dateOfBirth} à {formData.placeOfBirth}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-success mt-0.5" />
                      <div>
                        <p className="font-medium text-foreground">Contact</p>
                        <p className="text-muted-foreground">{formData.phone}</p>
                        {formData.email && (
                          <p className="text-sm text-muted-foreground">{formData.email}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="bg-info/10 border border-info/20 rounded-lg p-4">
                    <p className="text-sm text-foreground">
                      <strong>Important :</strong> Vous recevrez une notification par SMS
                      {formData.email && " et email"} lorsque votre document sera prêt à être retiré.
                      Un QR code vous sera fourni pour faciliter le retrait au guichet.
                    </p>
                  </div>
                </div>
              )}

              <div className="flex justify-between pt-4">
                {step > 1 && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setStep(step - 1)}
                  >
                    Précédent
                  </Button>
                )}
                {step < 3 ? (
                  <Button
                    type="button"
                    onClick={() => setStep(step + 1)}
                    disabled={step === 1 && !formData.documentType}
                    className="ml-auto"
                  >
                    Suivant
                  </Button>
                ) : (
                  <Button type="submit" className="ml-auto gap-2">
                    <Upload className="w-4 h-4" />
                    Envoyer la demande
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </form>
      </div>
    </div>
  );
};

export default RequestForm;
