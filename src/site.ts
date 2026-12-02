// Contact details and the Resume URL, shared by the home page and the Catalog,
// so the download link in either nav points at the same version.
// RESUME_VERSION is bumped by hand whenever public/resume.pdf is replaced.
// The ?v= query busts the CDN/browser cache so recruiters always
// get the current file even though the path stays stable.
export const RESUME_VERSION = "1.4.7";
export const RESUME_HREF = `${import.meta.env.BASE_URL}resume.pdf?v=${RESUME_VERSION}`;
export const EMAIL = "johndyates@gmail.com";
