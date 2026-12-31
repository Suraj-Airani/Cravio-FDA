import { useState } from 'react';
import SafeImage from '../common/SafeImage';
import Modal from '../common/Modal';

export default function RestaurantPhotos({ restaurant }) {
  const photos = restaurant.gallery?.length ? restaurant.gallery : [restaurant.image];
  const [activePhoto, setActivePhoto] = useState(null);

  return (
    <div>
      <h2
        style={{
          fontSize: 'var(--text-title)',
          fontWeight: 'var(--font-medium)',
          color: 'var(--color-text-primary)',
          marginBottom: 'var(--space-10)',
        }}
      >
        {restaurant.name} Photos ({photos.length})
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {photos.map((src, idx) => (
          <button
            key={`${src}-${idx}`}
            type="button"
            onClick={() => setActivePhoto(src)}
            className="h-[160px] sm:h-[200px] overflow-hidden p-0 cursor-pointer"
            style={{
              borderRadius: 'var(--radius-pill)',
              border: '1px solid var(--color-border)',
              backgroundColor: 'var(--color-bg-subtle)',
            }}
          >
            <SafeImage
              src={src}
              alt={`${restaurant.name} gallery ${idx + 1}`}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </button>
        ))}
      </div>

      <Modal
        isOpen={Boolean(activePhoto)}
        onClose={() => setActivePhoto(null)}
        title={restaurant.name}
        maxWidth="720px"
        ariaLabelledBy="photo-lightbox-title"
      >
        {activePhoto && (
          <SafeImage
            src={activePhoto}
            alt={restaurant.name}
            style={{ width: '100%', maxHeight: '72vh', objectFit: 'cover', display: 'block' }}
          />
        )}
      </Modal>
    </div>
  );
}
