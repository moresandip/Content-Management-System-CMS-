import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPageBySlug } from '../store/slices/publicPagesSlice';
import BlockRenderer from '../components/BlockRenderer';
import NotFoundPage from './NotFoundPage';
import { Layers, Loader2 } from 'lucide-react';

const DynamicPage = () => {
  const { slug } = useParams();
  const targetSlug = slug || 'home';

  const dispatch = useDispatch();
  const { activePage, isLoadingPage, pageError } = useSelector((state) => state.publicPages);

  useEffect(() => {
    dispatch(fetchPageBySlug(targetSlug));
  }, [targetSlug, dispatch]);

  if (isLoadingPage) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-4">
        <Loader2 className="w-8 h-8 text-emerald-400 animate-spin" />
        <p className="text-xs font-mono text-slate-400">Fetching dynamic block schema from Express API...</p>
      </div>
    );
  }

  if (pageError || !activePage) {
    return <NotFoundPage requestedSlug={targetSlug} />;
  }

  return (
    <article className="space-y-8 animate-fadeIn">
      {/* Page Title Header (Only show if no Hero block present) */}
      {!activePage.blocks?.some((b) => b.type === 'hero') && (
        <div className="space-y-3 pb-6 border-b border-slate-800">
          <h1 className="text-3xl sm:text-5xl font-extrabold font-outfit text-white tracking-tight">
            {activePage.title}
          </h1>
          {activePage.description && (
            <p className="text-base text-slate-400 max-w-3xl leading-relaxed">
              {activePage.description}
            </p>
          )}
        </div>
      )}

      {/* Dynamic Modular Block Parser Component */}
      <BlockRenderer blocks={activePage.blocks} />
    </article>
  );
};

export default DynamicPage;
