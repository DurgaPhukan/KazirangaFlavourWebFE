import { useEffect } from 'react';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: string;
}

const SEO: React.FC<SEOProps> = ({
  title = 'Kaziranga Flavours - Authentic Assamese Products',
  description = 'Discover authentic ethnic products and traditional food from Assam. Premium quality handicrafts, spices, tea, and traditional wear delivered to your doorstep.',
  keywords = 'assamese products, assam tea, traditional handicrafts, ethnic wear, assamese spices, kaziranga',
  image = 'https://images.unsplash.com/photo-1578643463396-0997cb5328c8?w=1200&auto=format&fit=crop&q=80',
  url = typeof window !== 'undefined' ? window.location.href : '',
  type = 'website',
}) => {
  useEffect(() => {
    const siteName = 'Kaziranga Flavours';
    const fullTitle = title.includes(siteName) ? title : `${title} | ${siteName}`;

    // Update document title
    document.title = fullTitle;

    // Helper function to update or create meta tags
    const updateMetaTag = (selector: string, attribute: string, name: string, content: string) => {
      let element = document.querySelector(selector);
      
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
      }
      
      element.setAttribute('content', content);
    };

    // Primary Meta Tags
    updateMetaTag('meta[name="title"]', 'name', 'title', fullTitle);
    updateMetaTag('meta[name="description"]', 'name', 'description', description);
    updateMetaTag('meta[name="keywords"]', 'name', 'keywords', keywords);
    updateMetaTag('meta[name="robots"]', 'name', 'robots', 'index, follow');
    updateMetaTag('meta[name="language"]', 'name', 'language', 'English');
    updateMetaTag('meta[name="author"]', 'name', 'author', siteName);

    // Open Graph / Facebook
    updateMetaTag('meta[property="og:type"]', 'property', 'og:type', type);
    updateMetaTag('meta[property="og:url"]', 'property', 'og:url', url);
    updateMetaTag('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    updateMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
    updateMetaTag('meta[property="og:image"]', 'property', 'og:image', image);
    updateMetaTag('meta[property="og:site_name"]', 'property', 'og:site_name', siteName);

    // Twitter
    updateMetaTag('meta[property="twitter:card"]', 'property', 'twitter:card', 'summary_large_image');
    updateMetaTag('meta[property="twitter:url"]', 'property', 'twitter:url', url);
    updateMetaTag('meta[property="twitter:title"]', 'property', 'twitter:title', fullTitle);
    updateMetaTag('meta[property="twitter:description"]', 'property', 'twitter:description', description);
    updateMetaTag('meta[property="twitter:image"]', 'property', 'twitter:image', image);

    // Canonical link
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', url);

    // Cleanup - reset to default title on unmount
    return () => {
      document.title = siteName;
    };
  }, [title, description, keywords, image, url, type]);

  return null;
};

export default SEO;
