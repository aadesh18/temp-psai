
import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Globe } from 'lucide-react';
import { AlertType } from '@/types';
import { LanguageCode } from '@/types/user';
import { useAlertTranslations } from '@/hooks/useAlertTranslations';
import { SUPPORTED_LANGUAGES } from '@/components/ui/language-selector';

interface MultiLanguagePreviewProps {
  alertType: AlertType;
  customTitle?: string;
  customMessage?: string;
  selectedLanguages: LanguageCode[];
}

const MultiLanguagePreview: React.FC<MultiLanguagePreviewProps> = ({
  alertType,
  customTitle,
  customMessage,
  selectedLanguages
}) => {
  const { getTranslation, loading } = useAlertTranslations();

  if (loading) {
    return (
      <Card className="bg-gray-800/50 border-gray-700">
        <CardContent className="p-4">
          <div className="animate-pulse">Loading translations...</div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-gray-800/50 border-gray-700">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-white text-sm">
          <Globe className="h-4 w-4" />
          Multi-Language Preview
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 max-h-60 overflow-y-auto">
        {selectedLanguages.map((langCode) => {
          const translation = getTranslation(alertType, langCode);
          const language = SUPPORTED_LANGUAGES[langCode];
          
          const title = customTitle || translation?.title || 'Alert';
          const message = customMessage || translation?.message || 'Alert message';
          
          return (
            <div key={langCode} className="border border-gray-600 rounded-lg p-3 bg-gray-900/30">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-lg">{language.flag}</span>
                <Badge variant="outline" className="text-xs bg-blue-900/30 text-blue-300 border-blue-700">
                  {language.name}
                </Badge>
              </div>
              <div className="space-y-1">
                <h4 className="font-medium text-white text-sm">{title}</h4>
                <p className="text-gray-300 text-xs leading-relaxed">{message}</p>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
};

export default MultiLanguagePreview;
