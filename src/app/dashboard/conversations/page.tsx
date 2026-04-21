"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { MessageSquare, RefreshCw } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { ConversationItem } from "@/components/ConversationItem";
import type { Conversation } from "@/types/conversation";

export default function ConversationsPage() {
  const router = useRouter();
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);

  const supabase = createClient();

  const fetchConversations = useCallback(async () => {
    try {
      setError(null);
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      // Obtener organization_id del perfil del usuario
      const { data: profile } = await supabase
        .from("profiles")
        .select("organization_id")
        .eq("id", user.id)
        .single();

      if (!profile?.organization_id) return;

      // Cargar conversaciones con datos del contacto
      const { data, error: fetchError } = await supabase
        .from("conversations")
        .select(`
          *,
          contact:contacts(*)
        `)
        .eq("organization_id", profile.organization_id)
        .order("last_message_at", { ascending: false, nullsFirst: false })
        .order("created_at", { ascending: false });

      if (fetchError) throw fetchError;
      setConversations(data ?? []);
    } catch (err) {
      console.error("Error cargando conversaciones:", err);
      setError("No se pudieron cargar las conversaciones.");
    } finally {
      setLoading(false);
    }
  }, [supabase]);

  useEffect(() => {
    fetchConversations();

    // Suscripción en tiempo real
    const channel = supabase
      .channel("conversations-realtime")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "conversations",
        },
        () => {
          fetchConversations();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [fetchConversations, supabase]);

  const handleConversationClick = (id: string) => {
    setActiveId(id);
    router.push(`/dashboard/conversations/${id}`);
  };

  const totalOpen = conversations.filter((c) => c.status === "open").length;
  const totalUnassigned = conversations.filter((c) => c.assigned_to === null).length;

  return (
    <div>
      {/* Header de la página */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "24px",
        }}
      >
        <div>
          <h1 className="dashboard-page-title" style={{ marginBottom: "4px" }}>
            Conversaciones
          </h1>
          {!loading && (
            <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.45)" }}>
              {totalOpen} abiertas · {totalUnassigned} sin agente
            </p>
          )}
        </div>
        <button
          onClick={fetchConversations}
          title="Actualizar"
          style={{
            background: "rgba(107, 78, 158, 0.15)",
            border: "1px solid rgba(107, 78, 158, 0.3)",
            borderRadius: "10px",
            padding: "10px",
            cursor: "pointer",
            color: "rgba(255,255,255,0.6)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "all 0.2s ease",
          }}
        >
          <RefreshCw size={16} />
        </button>
      </div>

      {/* Estado de carga */}
      {loading && (
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              style={{
                height: "90px",
                background: "rgba(26, 26, 46, 0.4)",
                border: "1px solid rgba(107, 78, 158, 0.15)",
                borderRadius: "12px",
                opacity: 0.6,
                animation: "pulse 1.5s ease-in-out infinite",
              }}
            />
          ))}
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="login-error" style={{ marginBottom: "16px" }}>
          {error}
        </div>
      )}

      {/* Lista vacía */}
      {!loading && !error && conversations.length === 0 && (
        <div className="dashboard-empty-state">
          <MessageSquare
            size={40}
            style={{ margin: "0 auto 16px", opacity: 0.4 }}
          />
          <p style={{ marginBottom: "8px", fontSize: "16px", color: "rgba(255,255,255,0.5)" }}>
            No hay conversaciones todavía
          </p>
          <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.3)" }}>
            Los mensajes de WhatsApp, Instagram y Facebook aparecerán aquí
          </p>
        </div>
      )}

      {/* Lista de conversaciones */}
      {!loading && conversations.length > 0 && (
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {conversations.map((conv) => (
            <ConversationItem
              key={conv.id}
              conversation={conv}
              isActive={conv.id === activeId}
              onClick={() => handleConversationClick(conv.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
