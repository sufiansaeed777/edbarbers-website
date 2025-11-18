import { Link, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

export default function Breadcrumb() {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter(x => x);
  
  // Don't show breadcrumb on homepage or about page
  if (pathnames.length === 0 || location.pathname === '/' || location.pathname === '/about') return null;

  const breadcrumbItems = [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://edstraditionalbarbers.co.uk"
    }
  ];

  const pathMap = {
    'services': 'Services',
    'location': 'Location',
    'gallery': 'Gallery', 
    'about': 'About',
    'locations': 'Locations',
    'northfleet': 'Northfleet',
    'chalk': 'Chalk'
  };

  pathnames.forEach((name, index) => {
    const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
    const isLast = index === pathnames.length - 1;
    
    breadcrumbItems.push({
      "@type": "ListItem",
      "position": index + 2,
      "name": pathMap[name] || name,
      "item": isLast ? undefined : `https://edstraditionalbarbers.co.uk${routeTo}`
    });
  });

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": breadcrumbItems
  };

  return (
    <>
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbSchema)}
        </script>
      </Helmet>
      
      <nav aria-label="Breadcrumb" className="bg-brand-900 py-3 px-6">
        <ol className="flex items-center space-x-2 text-sm max-w-6xl mx-auto">
          <li>
            <Link to="/" className="hover:text-accent transition-colors">
              Home
            </Link>
          </li>
          
          {pathnames.map((name, index) => {
            const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
            const isLast = index === pathnames.length - 1;
            
            return (
              <li key={name} className="flex items-center">
                <span className="mx-2 opacity-50">/</span>
                {isLast ? (
                  <span className="text-accent">{pathMap[name] || name}</span>
                ) : (
                  <Link to={routeTo} className="hover:text-accent transition-colors">
                    {pathMap[name] || name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}