import { motion } from 'framer-motion';
import { ImageIcon } from 'lucide-react';
import img1 from '@/assets/1.webp'
import img2 from '@/assets/2.webp'
import img3 from '@/assets/3.webp'
import img4 from '@/assets/4.webp'
import img5 from '@/assets/5.webp'
import img6 from '@/assets/6.webp'




const workspaceImages = [
  {
    id: 1,
    src: img1,
    alt: 'Modern coworking space with natural light',
    category: 'Open Workspace'
  },
  {
    id: 2,
    src: img2,
    alt: 'Private office with glass walls',
    category: 'Private Office'
  },
  {
    id: 3,
    src: img3,
    alt: 'Comfortable lounge area',
    category: 'Lounge Area'
  },
  {
    id: 4,
    src: img4,
    alt: 'Modern coworking space with natural light',
    category: 'Open Workspace'
  },
  {
    id: 5,
    src: img5,
    alt: 'Private office with glass walls',
    category: 'Private Office'
  },
  {
    id: 6,
    src: img6,
    alt: 'Comfortable lounge area',
    category: 'Lounge Area'
  }
];

const WorkspaceGallery = () => {
  return (
    <section id="workspace-gallery" className="py-16 md:py-24 bg-tertiary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Modern Workspace
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Experience our thoughtfully designed workspaces that inspire productivity and collaboration
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {workspaceImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-xl aspect-[4/3] bg-gray-100"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex flex-col justify-end p-6">
                <h3 className="text-white text-xl font-semibold">{image.category}</h3>
                <div className="flex items-center text-gray-200 text-sm mt-1">
                  <ImageIcon className="w-4 h-4 mr-1" />
                  <span>View details</span>
                </div>
              </div>
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
            </motion.div>
          ))}
        </div>

        {/* <div className="mt-12 text-center">
          <button className="inline-flex items-center px-6 py-3 border border-gray-300 rounded-full text-base font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors">
            View All Photos
            <svg className="ml-2 -mr-1 w-5 h-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
        </div> */}
      </div>
    </section>
  );
};

export default WorkspaceGallery;
