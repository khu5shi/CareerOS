/**
 * CareerOS content script — auto-captures job details from supported job boards.
 * Listens for messages from the popup and scrapes the page.
 */
(function () {
  function detectSource() {
    const host = location.hostname;
    if (host.includes("linkedin.com")) return "LinkedIn";
    if (host.includes("indeed.com")) return "Indeed";
    if (host.includes("naukri.com")) return "Naukri";
    if (host.includes("wellfound.com")) return "Wellfound";
    if (host.includes("internshala.com")) return "Internshala";
    return "Other";
  }

  const SELECTORS = {
    LinkedIn: {
      role: ".job-details-jobs-unified-top-card__job-title, .topcard__title",
      company: ".job-details-jobs-unified-top-card__company-name a, .topcard__org-name-link",
      location: ".job-details-jobs-unified-top-card__bullet, .topcard__flavor--bullet",
      description: ".jobs-description__content, .show-more-less-html__markup",
    },
    Indeed: {
      role: "h1.jobsearch-JobInfoHeader-title, [data-testid='jobsearch-JobInfoHeader-title']",
      company: "[data-testid='inlineHeader-companyName'] a, .jobsearch-CompanyInfoContainer a",
      location: "[data-testid='inlineHeader-companyLocation'] div",
      description: "#jobDescriptionText",
    },
    Naukri: {
      role: "h1.styles_jd-header-title__rZwM1, h1.jd-header-title",
      company: ".styles_jd-header-comp-name__MvqAI a, .jd-header-comp-name",
      location: ".styles_jhc__location__W_pVs a, .location",
      description: ".styles_JDC__dang-inner-html__h0K4t, .dang-inner-html",
    },
    Wellfound: {
      role: "h1, [class*='JobTitle']",
      company: "[class*='CompanyName'], [class*='startup-name']",
      location: "[class*='Location']",
      description: "[class*='JobDescription']",
    },
    Internshala: {
      role: ".heading_4_5.profile, .job-title",
      company: ".company_name, .heading_6.company_name",
      location: "#location_names, .location_link",
      description: ".text-container, .internship_details",
    },
  };

  function scrape() {
    const source = detectSource();
    const sel = SELECTORS[source] ?? {};
    const text = (q) => document.querySelector(q)?.innerText?.trim() ?? "";
    return {
      source,
      role: text(sel.role),
      company: text(sel.company),
      location: text(sel.location),
      description: text(sel.description)?.slice(0, 2000),
      jobUrl: location.href,
    };
  }

  chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
    if (msg?.type === "CAREEROS_SCRAPE") sendResponse(scrape());
    return true;
  });
})();
