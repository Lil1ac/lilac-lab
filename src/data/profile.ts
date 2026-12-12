import profileContent from "../../content/profile.json";

export const profile = profileContent;
export const github = profile.links.find((link) => link.label.toLowerCase() === "github");
