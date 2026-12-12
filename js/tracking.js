/**
 * =========================================================
 * GOOGLE ADS, GA4 & GOOGLE TAG MANAGER TRACKING MODULE
 * =========================================================
 * استبدل القيم التالية بأكواد حسابك الفعلية في Google Ads و GA4:
 */
const GOOGLE_TRACKING_CONFIG = {
  adsId: "AW-XXXXXXXXXX",
  ga4Id: "G-XXXXXXXXXX",
  gtmId: "GTM-XXXXXXX",
  conversionLabels: {
    phoneCall: "PHONE_CONVERSION_LABEL",
    whatsappClick: "WHATSAPP_CONVERSION_LABEL",
    plannerLead: "LEAD_CONVERSION_LABEL"
  },
  businessPhone: "97369770"
};

(function initGoogleTracking() {
  window.dataLayer = window.dataLayer || [];

  function pushDataLayer(eventName, params) {
    window.dataLayer.push(
      Object.assign(
        {
          event: eventName,
          page_language: "ar-KW",
          business_phone: GOOGLE_TRACKING_CONFIG.businessPhone
        },
        params || {}
      )
    );
  }

  function fireGtagEvent(eventName, params) {
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, params || {});
    }
  }

  function fireAdsConversion(labelKey, locationLabel) {
    const label = GOOGLE_TRACKING_CONFIG.conversionLabels[labelKey];
    if (!label || !GOOGLE_TRACKING_CONFIG.adsId) return;

    fireGtagEvent("conversion", {
      send_to: GOOGLE_TRACKING_CONFIG.adsId + "/" + label,
      event_category: "lead",
      event_label: locationLabel || "website"
    });
  }

  window.KuwaitConcreteTracker = {
    trackPhoneClick: function (locationLabel) {
      pushDataLayer("phone_call_click", { cta_location: locationLabel });
      fireGtagEvent("generate_lead", {
        method: "phone_call",
        cta_location: locationLabel
      });
      fireAdsConversion("phoneCall", locationLabel);
    },

    trackWhatsappClick: function (locationLabel) {
      pushDataLayer("whatsapp_click", { cta_location: locationLabel });
      fireGtagEvent("generate_lead", {
        method: "whatsapp",
        cta_location: locationLabel
      });
      fireAdsConversion("whatsappClick", locationLabel);
    },

    trackPlannerLead: function (service, propertyType, governorate) {
      pushDataLayer("project_planner_submit", {
        service_type: service,
        property_type: propertyType,
        governorate: governorate
      });
      fireGtagEvent("generate_lead", {
        method: "scope_planner_whatsapp",
        service_type: service,
        governorate: governorate
      });
      fireAdsConversion("plannerLead", service);
    },

    trackInteraction: function (eventName, details) {
      pushDataLayer(eventName, details);
      fireGtagEvent("select_content", Object.assign({ content_type: eventName }, details || {}));
    }
  };

  document.addEventListener("click", function (event) {
    const phoneLink = event.target.closest(".js-track-phone");
    if (phoneLink) {
      window.KuwaitConcreteTracker.trackPhoneClick(
        phoneLink.getAttribute("data-location") || "general"
      );
      return;
    }

    const waLink = event.target.closest(".js-track-whatsapp");
    if (waLink) {
      window.KuwaitConcreteTracker.trackWhatsappClick(
        waLink.getAttribute("data-location") || "general"
      );
    }
  });
})();
