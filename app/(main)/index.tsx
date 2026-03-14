import { ActivityIndicator, ScrollView, Text, View } from "react-native";
import { getAuth } from "firebase/auth";
import { sharedStyles } from "../../constants/sharedStyles";
import { dashboardStyle } from "../../constants/styles/dashboardStyle";
import { RecolteItem } from "../../types/recolte";
import { useCallback, useEffect, useState } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { COLORS } from "@/constants/colors";

export default function DashboardScreen() {
  const user = getAuth().currentUser;
  const [recoltesTotal, setRecoltesTotal] = useState(0);
  const [nomberParcellesActive, setNomberParcellesActive] = useState(0);
  const [rendementMoyen, setRendementMoyen] = useState(0);
  const [lastRecolte, setLastRecolte] = useState<RecolteItem[]>([]);
  const [loading, setLoading] = useState(true);

  const loadDashboard = useCallback(async () => {
    if (!user?.uid) {
      setLoading(false);
      return;
    }
    try {
      const [recoltes, parcelles, last] = await Promise.all([
        // je vais appeller les méthodes ici.
      ]);
      setRecoltesTotal(recoltes);
      setNomberParcellesActive(parcelles.length);
      setRendementMoyen(
        parcelles.length > 0 ? Math.round(recoltes / parcelles.length) : 0,
      );
      setLastRecolte(last);
    } catch {
      setRecoltesTotal(0);
      setNomberParcellesActive(0);
      setRendementMoyen(0);
      setLastRecolte([]);
    } finally {
      setLoading(false);
    }
  }, [user?.uid]);

  useFocusEffect(
    useCallback(() => {
      loadDashboard();
    }, [loadDashboard]),
  );
  
  if (loading && lastRecolte.length === 0) {
    return (
      <View style={sharedStyles.container}>
        <ActivityIndicator color={COLORS.text.primary}/>
      </View>
    )
  }
  return (
    <ScrollView
      style={sharedStyles.container}
      contentContainerStyle={sharedStyles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={dashboardStyle.welcome}>
        Bonjour
        {user?.displayName ? ` ${user?.displayName} ` : " Agricole"} 👋
      </Text>
      <View style={dashboardStyle.kpiRow}>
        <View style={dashboardStyle.kpiCard}>
          <Text style={dashboardStyle.kpiLabel}>Recoltes (Kg)</Text>
          <Text style={dashboardStyle.kpiValue}>{recoltesTotal}</Text>
        </View>
        <View style={dashboardStyle.kpiCard}>
          <Text style={dashboardStyle.kpiLabel}>Parcelles Actives</Text>
          <Text style={dashboardStyle.kpiValue}>{nomberParcellesActive}</Text>
        </View>
        <View style={dashboardStyle.kpiCard}>
          <Text style={dashboardStyle.kpiLabel}>Rendement Moyen (Kg)</Text>
          <Text style={dashboardStyle.kpiValue}>{rendementMoyen}</Text>
        </View>
      </View>
      <View style={sharedStyles.section}>
        <Text style={sharedStyles.sectionTitle}>Dernières récoltes</Text>
        {lastRecolte.length === 0 ? (
          <View style={dashboardStyle.emptyState}>
            <Text style={dashboardStyle.emptyText}>
              Aucune Récolte Enregistrée
            </Text>
            <Text style={dashboardStyle.emptyHint}>
              Ajoutez des récoltes depuis l’onglet « Mes Récoltes »
            </Text>
          </View>
        ) : (
          lastRecolte.map((r) => (
            <View key={r.id} style={dashboardStyle.recolteRow}>
              <Text style={dashboardStyle.recolteParcelle}>
                {r.parcelleName}
              </Text>
              <Text style={dashboardStyle.recoltePoids}>{r.poidsKg}</Text>
              <Text style={dashboardStyle.recolteDate}>{r.date}</Text>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
}
