import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { categories } from "@/data/categories";
import Lightbox from "@/components/Lightbox";

const CategoryPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const category = categories.find((c) => c.slug === slug);
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);

  if (!category) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground text-lg">Category not found.</p>
      </div>
    );
  }

  return (
    <motion.div
      className="min-h-screen bg-background text-foreground font-display"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Header */}
      <div className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center gap-4">
          <Link
            to="/#projects"
            className="p-2 hover:bg-secondary rounded-md transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="font-display text-xl md:text-2xl font-bold">{category.title}</h1>
            <p className="text-sm text-muted-foreground">{category.description}</p>
          </div>
        </div>
      </div>

      {/* Catalogue Grid */}
      <div className="container mx-auto px-1 py-2">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-1 md:gap-2">
          {category.images.map((image, index) => (
            <motion.div
              key={image.id}
              className="aspect-square overflow-hidden cursor-pointer group"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05, duration: 0.3 }}
              onClick={() => setLightbox({ src: image.src, alt: image.alt })}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-border py-6 text-center mt-8">
        <p className="text-sm text-muted-foreground">© 2024 LIVINGART ™. All rights reserved.</p>
      </footer>

      {/* Lightbox */}
      <Lightbox
        src={lightbox?.src || ""}
        alt={lightbox?.alt || ""}
        isOpen={!!lightbox}
        onClose={() => setLightbox(null)}
      />
    </motion.div>
  );
};

export default CategoryPage;
