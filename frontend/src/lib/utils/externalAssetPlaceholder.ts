const svgDataUri = (body: string): string =>
    `data:image/svg+xml,${encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">${body}</svg>`
    )}`

export const LOCAL_PLACEHOLDER_IMAGE = svgDataUri(
    '<rect width="32" height="32" rx="6" fill="#e5e7eb"/><circle cx="16" cy="12" r="5" fill="#9ca3af"/><path d="M6 30c2-6 6-9 10-9s8 3 10 9" fill="#9ca3af"/>'
)

export const LOCAL_TRANSPARENT_IMAGE = svgDataUri('<rect width="1" height="1" fill="transparent"/>')
