import { createAnonymousClient } from "@/utils/supabase/server";
import { resolveCardDesign, AUTHORITATIVE_AMBROS_CUSTOMER, AUTHORITATIVE_INTERIOR_CUSTOMER, AUTHORITATIVE_MAHADEV_CUSTOMER, AUTHORITATIVE_MIRA_CUSTOMER } from "@/utils/card-designs";
import { NextResponse } from "next/server";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const sanitizedSlug = typeof slug === "string" ? slug.trim().toLowerCase().slice(0, 100) : "";

    if (!sanitizedSlug) {
      return NextResponse.json(
        { error: "Valid profile slug is required." },
        { status: 400 }
      );
    }

    // Pure anonymous client: does not depend on admin session or client cookies
    const supabase = createAnonymousClient();

    // 1. Exact slug match
    let { data, error } = await supabase.rpc("get_public_card", {
      p_slug: sanitizedSlug,
    });

    // 2. Safe alias fallback for Ambros Studio brand card (ambros <-> ambros-studio)
    if ((!data || data.length === 0) && (sanitizedSlug === "ambros" || sanitizedSlug === "ambros-studio")) {
      const aliasSlug = sanitizedSlug === "ambros" ? "ambros-studio" : "ambros";
      const fallbackRes = await supabase.rpc("get_public_card", {
        p_slug: aliasSlug,
      });
      if (fallbackRes.data && fallbackRes.data.length > 0) {
        data = fallbackRes.data;
        error = null;
      }
    }

    if (error) {
      console.error("GET /api/cards/[slug] RPC error:", error.message);
      // If brand card and RPC fails, safely fallback to authoritative payload
      if (sanitizedSlug === "ambros" || sanitizedSlug === "ambros-studio") {
        return NextResponse.json({
          success: true,
          card: {
            ...AUTHORITATIVE_AMBROS_CUSTOMER,
            cardDesign: resolveCardDesign(AUTHORITATIVE_AMBROS_CUSTOMER.cardDesign).id,
          },
        });
      }
      if (sanitizedSlug === "maisonaurelle" || sanitizedSlug === "interior-luxury" || sanitizedSlug === "maison-aurelle") {
        return NextResponse.json({
          success: true,
          card: {
            ...AUTHORITATIVE_INTERIOR_CUSTOMER,
            cardDesign: resolveCardDesign(AUTHORITATIVE_INTERIOR_CUSTOMER.cardDesign).id,
          },
        });
      }
      if (sanitizedSlug === "mahadevspa" || sanitizedSlug === "mahadev-spa" || sanitizedSlug === "mahadev-spa-centre" || sanitizedSlug === "mahadev") {
        return NextResponse.json({
          success: true,
          card: {
            ...AUTHORITATIVE_MAHADEV_CUSTOMER,
            cardDesign: resolveCardDesign(AUTHORITATIVE_MAHADEV_CUSTOMER.cardDesign).id,
          },
        });
      }
      if (sanitizedSlug === "mira-auto-garage" || sanitizedSlug === "miraautogarage" || sanitizedSlug === "mira-auto" || sanitizedSlug === "mira") {
        return NextResponse.json({
          success: true,
          card: {
            ...AUTHORITATIVE_MIRA_CUSTOMER,
            cardDesign: resolveCardDesign(AUTHORITATIVE_MIRA_CUSTOMER.cardDesign).id,
          },
        });
      }
      return NextResponse.json(
        { error: "Failed to retrieve digital business card." },
        { status: 500 }
      );
    }

    if (!data || !Array.isArray(data) || data.length === 0) {
      // Authoritative fallback for verified Ambros Studio brand card
      if (sanitizedSlug === "ambros" || sanitizedSlug === "ambros-studio") {
        return NextResponse.json({
          success: true,
          card: {
            ...AUTHORITATIVE_AMBROS_CUSTOMER,
            cardDesign: resolveCardDesign(AUTHORITATIVE_AMBROS_CUSTOMER.cardDesign).id,
          },
        });
      }
      if (sanitizedSlug === "maisonaurelle" || sanitizedSlug === "interior-luxury" || sanitizedSlug === "maison-aurelle") {
        return NextResponse.json({
          success: true,
          card: {
            ...AUTHORITATIVE_INTERIOR_CUSTOMER,
            cardDesign: resolveCardDesign(AUTHORITATIVE_INTERIOR_CUSTOMER.cardDesign).id,
          },
        });
      }
      if (sanitizedSlug === "mahadevspa" || sanitizedSlug === "mahadev-spa" || sanitizedSlug === "mahadev-spa-centre" || sanitizedSlug === "mahadev") {
        return NextResponse.json({
          success: true,
          card: {
            ...AUTHORITATIVE_MAHADEV_CUSTOMER,
            cardDesign: resolveCardDesign(AUTHORITATIVE_MAHADEV_CUSTOMER.cardDesign).id,
          },
        });
      }
      if (sanitizedSlug === "mira-auto-garage" || sanitizedSlug === "miraautogarage" || sanitizedSlug === "mira-auto" || sanitizedSlug === "mira") {
        return NextResponse.json({
          success: true,
          card: {
            ...AUTHORITATIVE_MIRA_CUSTOMER,
            cardDesign: resolveCardDesign(AUTHORITATIVE_MIRA_CUSTOMER.cardDesign).id,
          },
        });
      }
      return NextResponse.json(
        { error: "Card not found or currently unavailable." },
        { status: 404 }
      );
    }

    const card = data[0];
    const resolvedDesign = resolveCardDesign(card.card_design);

    return NextResponse.json({
      success: true,
      source: "database",
      card: {
        fullName: card.full_name,
        designation: card.designation || "",
        company: card.company_name || "",
        description: card.description || "",
        phone: card.mobile_number || "",
        whatsapp: card.whatsapp_number || "",
        email: card.email || "",
        website: card.website || "",
        address: card.business_address || "",
        socialInstagram: card.instagram_url || "",
        socialLinkedIn: card.linkedin_url || "",
        cardDesign: resolvedDesign.id,
        profileSlug: card.profile_slug,
        avatarUrl: card.avatar_url || card.profile_image_url || "",
        customSettings: card.custom_settings || null,
      },
    }, {
      headers: {
        "Cache-Control": "public, max-age=0, s-maxage=60, stale-while-revalidate=300",
        "X-Ambros-Source": "database",
      },
    });
  } catch (err: any) {
    console.error("GET /api/cards/[slug] unexpected error:", err?.message);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}
