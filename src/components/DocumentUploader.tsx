import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Camera, Upload, X, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface DocumentUploaderProps {
  requestId: string;
  onUploadComplete?: () => void;
}

export const DocumentUploader = ({ requestId, onUploadComplete }: DocumentUploaderProps) => {
  const [files, setFiles] = useState<File[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
    }
  };

  const handleUpload = async () => {
    if (files.length === 0) return;
    
    setIsUploading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Non authentifié");

      for (const file of files) {
        const filePath = `${user.id}/${requestId}/${file.name}`;
        
        const { error: uploadError } = await supabase.storage
          .from("documents")
          .upload(filePath, file);

        if (uploadError) throw uploadError;

        const { error: dbError } = await supabase.from("request_documents").insert({
          request_id: requestId,
          file_name: file.name,
          file_path: filePath,
          file_type: file.type,
          file_size: file.size,
        });

        if (dbError) throw dbError;
      }

      toast({
        title: "Documents uploadés",
        description: "Vos documents ont été envoyés avec succès.",
      });
      
      setFiles([]);
      onUploadComplete?.();
    } catch (error: any) {
      toast({
        title: "Erreur",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <Card className="p-4">
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept="image/*,application/pdf"
        onChange={handleFileChange}
        className="hidden"
      />
      
      <div className="space-y-4">
        {files.map((file, idx) => (
          <div key={idx} className="flex items-center justify-between p-2 bg-muted rounded">
            <span className="text-sm truncate">{file.name}</span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setFiles(files.filter((_, i) => i !== idx))}
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        ))}
        
        <div className="flex gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => fileInputRef.current?.click()}
            className="flex-1"
          >
            <Upload className="w-4 h-4 mr-2" />
            Choisir fichiers
          </Button>
          <Button
            type="button"
            onClick={handleUpload}
            disabled={files.length === 0 || isUploading}
          >
            {isUploading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
            Envoyer
          </Button>
        </div>
      </div>
    </Card>
  );
};