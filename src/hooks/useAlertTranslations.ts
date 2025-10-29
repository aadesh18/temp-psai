
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { LanguageCode } from '@/types/user';
import { AlertType } from '@/types';

interface AlertTranslation {
  id: string;
  alert_type: string;
  language_code: LanguageCode;
  title: string;
  message: string;
}

export const useAlertTranslations = () => {
  const [translations, setTranslations] = useState<AlertTranslation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTranslations = async () => {
      try {
        const { data, error } = await supabase
          .from('emergency_alert_translations')
          .select('*')
          .order('alert_type', { ascending: true })
          .order('language_code', { ascending: true });

        if (error) throw error;
        setTranslations(data || []);
      } catch (error) {
        console.error('Error fetching translations:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTranslations();
  }, []);

  const getTranslation = (alertType: AlertType, languageCode: LanguageCode) => {
    return translations.find(
      t => t.alert_type === alertType && t.language_code === languageCode
    );
  };

  const getTranslationsForType = (alertType: AlertType) => {
    return translations.filter(t => t.alert_type === alertType);
  };

  return {
    translations,
    loading,
    getTranslation,
    getTranslationsForType
  };
};
