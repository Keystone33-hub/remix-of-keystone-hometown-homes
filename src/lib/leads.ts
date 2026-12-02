/* --------------------------------------------------------------------------
   FORM ENDPOINT: the ONE place every form on the site sends its leads.

   TODO (Stacey / web person): paste your lead endpoint between the quotes,
   e.g. a Zapier "Catch Hook" URL that creates the lead in Follow Up Boss:
     export const FORM_ENDPOINT = "https://hooks.zapier.com/hooks/catch/123456/abcdef/";

   While it is empty (""), forms don't send to Follow Up Boss; visitors just see
   the "Thank you" message. (The Home page form also saves every message to the
   project's contact_submissions table, so those are never lost.)
   Never put a Follow Up Boss API key here: this file ships to the browser.
   -------------------------------------------------------------------------- */
export const FORM_ENDPOINT = "";

export const THANK_YOU = "Thank you, we'll be in touch within one business day.";
