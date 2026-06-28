import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, EffectCoverflow, Autoplay } from 'swiper/modules';
import { ArrowRight } from 'lucide-react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-coverflow';

const PLACEHOLDER = '/logo-emblem.png';

export default function ProjectsCarousel({ sectors, onExplore }) {
  const displaySectors = sectors.filter((s) => s.image !== PLACEHOLDER);
  return (
    <section className="projects-carousel-section">
      <div className="section-header">
        <span className="section-tag">FEATURED EXECUTIONS</span>
        <h2 className="section-title">Recent Finishing Work</h2>
        <p className="section-subtitle">
          A rotating showcase of our completed sectors. Drag, swipe, or use the arrows to browse.
        </p>
      </div>

      <Swiper
        modules={[Navigation, Pagination, EffectCoverflow, Autoplay]}
        effect="coverflow"
        grabCursor={true}
        centeredSlides={true}
        slidesPerView="auto"
        loop={true}
        autoplay={{ delay: 3500, disableOnInteraction: false, pauseOnMouseEnter: true }}
        coverflowEffect={{ rotate: 35, stretch: 0, depth: 180, modifier: 1, slideShadows: true }}
        navigation={true}
        pagination={{ clickable: true }}
        className="projects-swiper"
      >
        {displaySectors.map((sector) => (
          <SwiperSlide key={sector.id} className="project-slide">
            <div className="project-slide-inner" onClick={() => onExplore(sector)}>
              <img src={sector.image} alt={sector.title} className="project-slide-img" loading="lazy" />
              <div className="project-slide-overlay">
                <h3>{sector.title}</h3>
                <span className="project-slide-cta">
                  View Details <ArrowRight size={14} />
                </span>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
