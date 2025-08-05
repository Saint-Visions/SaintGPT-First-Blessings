import React, { useEffect, useState } from 'react';
import { BuilderComponent, builder } from '@builder.io/react';

// Your Builder.io credentials
const API_KEY = '2c553a9d8cf24e6eae81a4a63962c5a4';
const PROJECT_ID = '359e5f7526ba4dc6bdbe0614863f8039';

// Initialize Builder with your API key
builder.init(API_KEY);

export default function ExportedDesign() {
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        console.log('Fetching Builder.io content...');

        // Try direct API call first
        const response = await fetch(`https://cdn.builder.io/api/v3/content/page?apiKey=${API_KEY}&limit=1&cachebust=true`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          }
        });

        if (response.ok) {
          const data = await response.json();
          console.log('Builder.io API response:', data);

          if (data.results && data.results.length > 0) {
            setContent(data.results[0]);
          } else {
            console.log('No content found in Builder.io project');
            setError('No content found in your Builder.io project');
          }
        } else {
          throw new Error(`API call failed: ${response.status} ${response.statusText}`);
        }

        setLoading(false);
      } catch (err) {
        console.error('Error fetching Builder content:', err);
        setError(err.message);
        setLoading(false);
      }
    };

    fetchContent();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0F0F0F] flex items-center justify-center">
        <div className="text-white text-xl">Loading your design...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#0F0F0F] flex items-center justify-center p-4">
        <div className="text-center max-w-md">
          <div className="text-red-400 text-xl mb-4">Builder.io Connection Error</div>
          <div className="text-white mb-4">{error}</div>
          <div className="text-gray-400 text-sm">
            Project ID: {PROJECT_ID}<br/>
            API Key: {API_KEY.substring(0, 8)}...
          </div>
        </div>
      </div>
    );
  }

  if (!content) {
    return (
      <div className="min-h-screen bg-[#0F0F0F] flex items-center justify-center">
        <div className="text-white text-xl">No content found in your Builder.io project</div>
      </div>
    );
  }

  return (
    <BuilderComponent
      model="page"
      content={content}
      options={{
        includeRefs: true
      }}
    />
  );
}
