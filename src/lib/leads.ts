/* --------------------------------------------------------------------------
   FORM ENDPOINT: the ONE place every form on the site sends its leads.

   TODO (Stacey / web person): paste your lead endpoint between the quotes,
   e.g. a Zapier "Catch Hook" URL that creates the lead in Follow Up Boss:
     export const FORM_ENDPOINT = "https://hooks.zapier.com/hooks/catch/123456/abcdef/";

   Every form saves privately to contact_submissions before showing success.
   While this is empty, optional Follow Up Boss forwarding is off.
   Never put a Follow Up Boss API key here: this file ships to the browser.
   -------------------------------------------------------------------------- */
export const FORM_ENDPOINT = "";

export const THANK_YOU = "Thank you, we'll be in touch within one business day.";
