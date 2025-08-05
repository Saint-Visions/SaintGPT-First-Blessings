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

        // Try different content models that Figma exports might use
        const models = ['page', 'component', 'data', 'symbol'];
        let foundContent = null;

        for (const model of models) {
          try {
            console.log(`Trying model: ${model}`);
            const response = await fetch(`https://cdn.builder.io/api/v3/content/${model}?apiKey=${API_KEY}&limit=10&cachebust=true`, {
              method: 'GET',
              headers: {
                'Content-Type': 'application/json',
              }
            });

            if (response.ok) {
              const data = await response.json();
              console.log(`${model} API response:`, data);

              if (data.results && data.results.length > 0) {
                foundContent = data.results[0];
                console.log(`Found content in ${model} model:`, foundContent);
                break;
              }
            }
          } catch (modelErr) {
            console.log(`Error with ${model} model:`, modelErr);
          }
        }

        if (foundContent) {
          setContent(foundContent);
        } else {
          // Try getting ALL content to see what's available
          const allResponse = await fetch(`https://cdn.builder.io/api/v1/query/${API_KEY}/page?limit=20&cachebust=true`);
          if (allResponse.ok) {
            const allData = await allResponse.json();
            console.log('All available content:', allData);

            if (allData && allData.length > 0) {
              setContent(allData[0]);
            } else {
              setError('Your Figma export may still be processing. Try refreshing in a few moments.');
            }
          } else {
            setError('Could not access your Builder.io project. Please check your API key.');
          }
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
