function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isStringArray(value: unknown) {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}

function isLinkArray(value: unknown) {
  return (
    Array.isArray(value) &&
    value.every((item) => isRecord(item) && typeof item.label === "string" && typeof item.href === "string")
  );
}

function validateProfile(data: unknown) {
  return (
    isRecord(data) &&
    typeof data.name === "string" &&
    typeof data.handle === "string" &&
    typeof data.status === "string" &&
    typeof data.location === "string" &&
    isStringArray(data.directions) &&
    isLinkArray(data.links)
  );
}

function validateProjects(data: unknown) {
  return (
    Array.isArray(data) &&
    new Set(data.map((item) => item?.slug)).size === data.length &&
    data.every(
      (item) =>
        isRecord(item) &&
        typeof item.slug === "string" &&
        /^[a-zA-Z0-9_-]+$/.test(item.slug) &&
        typeof item.title === "string" &&
        typeof item.description === "string" &&
        isStringArray(item.tags) &&
        typeof item.featured === "boolean" &&
        typeof item.updatedAt === "string" &&
        typeof item.href === "string" &&
        (item.category === undefined || typeof item.category === "string") &&
        (item.cover === undefined || item.cover === "" ||
          (typeof item.cover === "string" && /^\/art\/[\w-]+\.(webp|png|jpe?g)$/.test(item.cover))) &&
        (item.result === undefined || typeof item.result === "string") &&
        (item.details === undefined || isStringArray(item.details)) &&
        (item.href ? /^(https?:\/\/|\/(?!\/))/.test(item.href) :
          Array.isArray(item.details) && item.details.some((line) => line.trim()))
    )
  );
}

function validatePosts(data: unknown) {
  return (
    Array.isArray(data) &&
    new Set(data.map((item) => item?.slug)).size === data.length &&
    data.every(
      (item) =>
        isRecord(item) &&
        typeof item.slug === "string" &&
        /^[a-zA-Z0-9_-]+$/.test(item.slug) &&
        (item.projectSlug === undefined || typeof item.projectSlug === "string") &&
        typeof item.title === "string" &&
        typeof item.excerpt === "string" &&
        typeof item.publishedAt === "string" &&
        isStringArray(item.tags) &&
        (item.body === undefined || isStringArray(item.body))
    )
  );
}

function validateSkills(data: unknown) {
  return (
    Array.isArray(data) &&
    data.every(
      (item) =>
        isRecord(item) &&
        typeof item.group === "string" &&
        typeof item.focus === "string" &&
        isStringArray(item.items)
    )
  );
}

export function validateContentPayload(file: string, data: unknown) {
  if (file === "content/profile.json") {
    return validateProfile(data);
  }

  if (file === "content/projects.json") {
    return validateProjects(data);
  }

  if (file === "content/posts.json") {
    return validatePosts(data);
  }

  if (file === "content/skills.json") {
    return validateSkills(data);
  }

  if (file === "content/site.json") {
    return isRecord(data) && typeof data.availability === "string" && typeof data.bio === "string" &&
      Array.isArray(data.education) && data.education.every((item) =>
        isRecord(item) && typeof item.school === "string" && typeof item.period === "string" &&
        typeof item.degree === "string" && typeof item.extra === "string"
      );
  }

  return false;
}
