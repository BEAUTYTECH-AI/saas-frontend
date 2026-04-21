"use client";

import { formatDistanceToNow } from "date-fns";
import { es } from "date-fns/locale";
import type { Conversation } from "@/types/conversation";

interface Props {
  conversation: Conversation;
  isActive?: boolean;
  onClick: () => void;
}

function ChannelIcon({ channel }: { channel: string }) {
  const icons: Record<string, { emoji: string; color: string; label: string }> = {
    whatsapp: { emoji: "💬", color: "#25D366", label: "WhatsApp" },
    instagram: { emoji: "📸", color: "#E1306C", label: "Instagram" },
    facebook: { emoji: "📘", color: "#1877F2", label: "Facebook" },
  };
  const icon = icons[channel] ?? { emoji: "💬", color: "#6B4E9E", label: channel };
  return (
    <span
      title={icon.label}
      style={{
        fontSize: "12px",
        background: `${icon.color}22`,
        border: `1px solid ${icon.color}44`,
        borderRadius: "6px",
        padding: "2px 6px",
        color: icon.color,
        fontWeight: 600,
        letterSpacing: "0.3px",
        display: "inline-flex",
        alignItems: "center",
        gap: "3px",
      }}
    >
      {icon.emoji} {icon.label}
    </span>
  );
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, { label: string; color: string; bg: string }> = {
    open: { label: "Abierta", color: "#22c55e", bg: "#22c55e18" },
    pending: { label: "Pendiente", color: "#eab308", bg: "#eab30818" },
    closed: { label: "Cerrada", color: "#6b7280", bg: "#6b728018" },
  };
  const s = map[status] ?? map.open;
  return (
    <span
      style={{
        fontSize: "11px",
        fontWeight: 600,
        color: s.color,
        background: s.bg,
        border: `1px solid ${s.color}44`,
        borderRadius: "6px",
        padding: "2px 7px",
      }}
    >
      {s.label}
    </span>
  );
}

export function ConversationItem({ conversation, isActive, onClick }: Props) {
  const contactName =
    conversation.contact?.name ??
    conversation.contact?.phone ??
    conversation.contact?.instagram_id ??
    conversation.contact?.facebook_id ??
    "Contacto desconocido";

  const initials = contactName
    .split(" ")
    .filter(Boolean)
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const timeAgo = conversation.last_message_at
    ? formatDistanceToNow(new Date(conversation.last_message_at), {
        addSuffix: true,
        locale: es,
      })
    : formatDistanceToNow(new Date(conversation.created_at), {
        addSuffix: true,
        locale: es,
      });

  const isUnassigned = conversation.assigned_to === null;

  return (
    <button
      onClick={onClick}
      style={{
        width: "100%",
        background: isActive
          ? "rgba(201, 165, 92, 0.08)"
          : "rgba(26, 26, 46, 0.4)",
        border: isActive
          ? "1px solid rgba(201, 165, 92, 0.35)"
          : "1px solid rgba(107, 78, 158, 0.2)",
        borderRadius: "12px",
        padding: "14px 16px",
        cursor: "pointer",
        textAlign: "left",
        transition: "all 0.2s ease",
        display: "flex",
        alignItems: "flex-start",
        gap: "12px",
        position: "relative",
      }}
      onMouseEnter={(e) => {
        if (!isActive) {
          (e.currentTarget as HTMLButtonElement).style.background =
            "rgba(107, 78, 158, 0.15)";
          (e.currentTarget as HTMLButtonElement).style.borderColor =
            "rgba(107, 78, 158, 0.4)";
        }
      }}
      onMouseLeave={(e) => {
        if (!isActive) {
          (e.currentTarget as HTMLButtonElement).style.background =
            "rgba(26, 26, 46, 0.4)";
          (e.currentTarget as HTMLButtonElement).style.borderColor =
            "rgba(107, 78, 158, 0.2)";
        }
      }}
    >
      {/* Avatar */}
      <div
        style={{
          width: "42px",
          height: "42px",
          borderRadius: "50%",
          background: "linear-gradient(135deg, #6B4E9E, #8B6BBF)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          fontWeight: 700,
          fontSize: "14px",
          flexShrink: 0,
          boxShadow: "0 0 10px rgba(107, 78, 158, 0.3)",
          position: "relative",
        }}
      >
        {initials}
        {/* Punto naranja si sin agente */}
        {isUnassigned && (
          <span
            style={{
              position: "absolute",
              top: "-2px",
              right: "-2px",
              width: "10px",
              height: "10px",
              borderRadius: "50%",
              background: "#f97316",
              border: "2px solid #1a1a2e",
            }}
            title="Sin agente asignado"
          />
        )}
      </div>

      {/* Contenido */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "4px",
          }}
        >
          <span
            style={{
              fontSize: "14px",
              fontWeight: 600,
              color: "#ffffff",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
              maxWidth: "160px",
            }}
          >
            {contactName}
          </span>
          <span
            style={{
              fontSize: "11px",
              color: "rgba(255,255,255,0.4)",
              flexShrink: 0,
              marginLeft: "8px",
            }}
          >
            {timeAgo}
          </span>
        </div>

        <div
          style={{
            fontSize: "12px",
            color: "rgba(255,255,255,0.45)",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
            marginBottom: "8px",
          }}
        >
          {conversation.last_message ?? "Nueva conversación"}
        </div>

        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
          <ChannelIcon channel={conversation.channel} />
          <StatusBadge status={conversation.status} />
        </div>
      </div>
    </button>
  );
}
