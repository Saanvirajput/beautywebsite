'use client';

/**
 * PlaceholderMedia Component
 * Displays a clean, blank background with a number (1, 2, 3) for media content.
 * Used when actual images/videos are not available.
 */

const PlaceholderMedia = ({ number, className = '', aspectRatio = 'aspect-square' }) => {
    return (
        <div
            className={`bg-[#151020] flex items-center justify-center border border-[#7B5CFF]/10 overflow-hidden ${aspectRatio} ${className}`}
            aria-label={`Media placeholder ${number}`}
        >
            <span className="text-4xl font-black text-[#FF2E93]/20 italic">
                {number}
            </span>
        </div>
    );
};

export default PlaceholderMedia;
