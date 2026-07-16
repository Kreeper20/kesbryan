type ImageParams = {
    w?: number
    h?: number
    fit?: 'contain' | 'cover' | 'fill'
    q?: number
    fm?: 'avif' | 'jpg' | 'png' | 'webp' | 'gif'
}

// Builds a Netlify Image CDN URL so images are resized/re-encoded on the fly
// instead of shipping the full-size source file to every viewport.
export const netlifyImage = (url: string, params: ImageParams = {}) => {
    const search = new URLSearchParams({ url })
    for (const [key, value] of Object.entries(params)) {
        if (value !== undefined) search.set(key, String(value))
    }
    return `/.netlify/images?${search.toString()}`
}
