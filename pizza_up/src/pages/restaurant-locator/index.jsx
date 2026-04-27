import React, { useState, useMemo } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Footer from '../../components/ui/Footer';
import Icon from '../../components/AppIcon';
import LocationCard from './components/LocationCard';
import MapView from './components/MapView';
import FilterPanel from './components/FilterPanel';
import LocationDetails from './components/LocationDetails';
import StatsSection from './components/StatsSection';

const RestaurantLocator = () => {
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [detailsLocation, setDetailsLocation] = useState(null);
  const [viewMode, setViewMode] = useState('grid');
  const [filters, setFilters] = useState({
    searchQuery: '',
    district: 'all',
    sortBy: 'nearest',
    openOnly: false,
    deliveryAvailable: false,
    halalOnly: false,
    newOnly: false
  });

  const locations = [
  {
    id: 1,
    name: "Pizza Up Yunusobod",
    address: "Amir Temur ko'chasi 107, Yunusobod tumani",
    landmark: "Mega Planet yonida",
    district: "yunusabad",
    phone: "+998 71 200 1001",
    lat: 41.3456,
    lng: 69.2891,
    image: "https://images.unsplash.com/photo-1696420690958-96c825a6b256",
    imageAlt: "Modern pizza restaurant interior with warm lighting, wooden tables, open kitchen with brick pizza oven, contemporary design with comfortable seating",
    isOpen: true,
    isNew: false,
    halal: true,
    deliveryRadius: 7,
    parking: "Bepul avtoturargoh 50 ta o\'rin",
    hours: [
    { day: "Dushanba", open: "10:00", close: "23:00" },
    { day: "Seshanba", open: "10:00", close: "23:00" },
    { day: "Chorshanba", open: "10:00", close: "23:00" },
    { day: "Payshanba", open: "10:00", close: "23:00" },
    { day: "Juma", open: "10:00", close: "23:00" },
    { day: "Shanba", open: "09:00", close: "00:00" },
    { day: "Yakshanba", open: "09:00", close: "00:00" }],

    prayerTimeNote: "Namoz vaqtida qisqa tanaffus",
    specialties: ["Margherita Klassik", "O\'zbek Plov Pizza", "Chorizo Maxsus"],
    communityEvents: [
    "Mahalliy maktablar bilan hamkorlik",
    "Xayriya tadbirlari",
    "Oilaviy bayramlar uchun maxsus paketlar"]

  },
  {
    id: 2,
    name: "Pizza Up Chilonzor",
    address: "Bunyodkor ko'chasi 45, Chilonzor tumani",
    landmark: "Chilonzor bozori yaqinida",
    district: "chilonzor",
    phone: "+998 71 200 1002",
    lat: 41.2756,
    lng: 69.2034,
    image: "https://images.unsplash.com/photo-1716237389072-354bcb7ab6d0",
    imageAlt: "Cozy restaurant dining area with rustic wooden furniture, exposed brick walls, hanging pendant lights, family-friendly atmosphere with booth seating",
    isOpen: true,
    isNew: true,
    halal: true,
    deliveryRadius: 6,
    parking: "Bepul avtoturargoh 40 ta o\'rin",
    hours: [
    { day: "Dushanba", open: "10:00", close: "23:00" },
    { day: "Seshanba", open: "10:00", close: "23:00" },
    { day: "Chorshanba", open: "10:00", close: "23:00" },
    { day: "Payshanba", open: "10:00", close: "23:00" },
    { day: "Juma", open: "10:00", close: "23:00" },
    { day: "Shanba", open: "09:00", close: "00:00" },
    { day: "Yakshanba", open: "09:00", close: "00:00" }],

    prayerTimeNote: "Namoz vaqtida qisqa tanaffus",
    specialties: ["Pepperoni Klassik", "Qo\'ziqorin Pizza", "Dengiz mahsulotlari"],
    communityEvents: [
    "Yoshlar markazlari bilan hamkorlik",
    "Sport tadbirlari homiysi",
    "Tug\'ilgan kunlar uchun chegirmalar"]

  },
  {
    id: 3,
    name: "Pizza Up Mirzo Ulug\'bek",
    address: "Mirzo Ulug'bek ko'chasi 89, Mirzo Ulug'bek tumani",
    landmark: "Universitetlar yonida",
    district: "mirzo-ulugbek",
    phone: "+998 71 200 1003",
    lat: 41.3234,
    lng: 69.3345,
    image: "https://images.unsplash.com/photo-1643067635816-4fcb81e30f4a",
    imageAlt: "Contemporary restaurant space with modern minimalist design, large windows with natural light, sleek furniture, open concept layout with bar area",
    isOpen: false,
    isNew: false,
    halal: true,
    deliveryRadius: 5,
    parking: "Bepul avtoturargoh 30 ta o\'rin",
    hours: [
    { day: "Dushanba", open: "10:00", close: "23:00" },
    { day: "Seshanba", open: "10:00", close: "23:00" },
    { day: "Chorshanba", open: "10:00", close: "23:00" },
    { day: "Payshanba", open: "10:00", close: "23:00" },
    { day: "Juma", open: "10:00", close: "23:00" },
    { day: "Shanba", open: "09:00", close: "00:00" },
    { day: "Yakshanba", open: "09:00", close: "00:00" }],

    prayerTimeNote: "Namoz vaqtida qisqa tanaffus",
    specialties: ["Talaba maxsus to\'plami", "Vegetarian Pizza", "BBQ Tovuq"],
    communityEvents: [
    "Universitet talabalari uchun chegirmalar",
    "Ilmiy tadbirlar homiysi",
    "Kitob o\'qish klublari bilan hamkorlik"]

  },
  {
    id: 4,
    name: "Pizza Up Yakkasaroy",
    address: "Shota Rustaveli ko'chasi 23, Yakkasaroy tumani",
    landmark: "Magic City yonida",
    district: "yakkasaray",
    phone: "+998 71 200 1004",
    lat: 41.2889,
    lng: 69.2456,
    image: "https://images.unsplash.com/photo-1686297497125-8e884ac9e2b4",
    imageAlt: "Elegant restaurant interior with sophisticated ambiance, crystal chandeliers, upholstered chairs, marble tables, fine dining atmosphere with professional service",
    isOpen: true,
    isNew: false,
    halal: true,
    deliveryRadius: 6,
    parking: "Bepul avtoturargoh 45 ta o\'rin",
    hours: [
    { day: "Dushanba", open: "10:00", close: "23:00" },
    { day: "Seshanba", open: "10:00", close: "23:00" },
    { day: "Chorshanba", open: "10:00", close: "23:00" },
    { day: "Payshanba", open: "10:00", close: "23:00" },
    { day: "Juma", open: "10:00", close: "23:00" },
    { day: "Shanba", open: "09:00", close: "00:00" },
    { day: "Yakshanba", open: "09:00", close: "00:00" }],

    prayerTimeNote: "Namoz vaqtida qisqa tanaffus",
    specialties: ["Premium Truffle Pizza", "Quattro Formaggi", "Prosciutto Maxsus"],
    communityEvents: [
    "Biznes uchrashuvlari uchun maxsus xonalar",
    "Korporativ tadbirlar",
    "VIP mijozlar dasturi"]

  },
  {
    id: 5,
    name: "Pizza Up Sergeli",
    address: "Sergeli ko'chasi 156, Sergeli tumani",
    landmark: "Sergeli savdo markazi yonida",
    district: "sergeli",
    phone: "+998 71 200 1005",
    lat: 41.2123,
    lng: 69.2234,
    image: "https://images.unsplash.com/photo-1694230010870-9a2e3e63c192",
    imageAlt: "Family-friendly restaurant with colorful decor, spacious dining area, children's play corner, casual atmosphere with booth and table seating options",
    isOpen: true,
    isNew: true,
    halal: true,
    deliveryRadius: 7,
    parking: "Bepul avtoturargoh 60 ta o\'rin",
    hours: [
    { day: "Dushanba", open: "10:00", close: "23:00" },
    { day: "Seshanba", open: "10:00", close: "23:00" },
    { day: "Chorshanba", open: "10:00", close: "23:00" },
    { day: "Payshanba", open: "10:00", close: "23:00" },
    { day: "Juma", open: "10:00", close: "23:00" },
    { day: "Shanba", open: "09:00", close: "00:00" },
    { day: "Yakshanba", open: "09:00", close: "00:00" }],

    prayerTimeNote: "Namoz vaqtida qisqa tanaffus",
    specialties: ["Oilaviy mega to\'plam", "Bolalar maxsus menyu", "Shirin pizzalar"],
    communityEvents: [
    "Bolalar bayramlari",
    "Oilaviy dam olish kunlari",
    "Mahalla tadbirlari homiysi"]

  }];


  const filteredLocations = useMemo(() => {
    let result = [...locations];

    if (filters?.searchQuery) {
      const query = filters?.searchQuery?.toLowerCase();
      result = result?.filter((loc) =>
      loc?.name?.toLowerCase()?.includes(query) ||
      loc?.address?.toLowerCase()?.includes(query) ||
      loc?.landmark?.toLowerCase()?.includes(query)
      );
    }

    if (filters?.district !== 'all') {
      result = result?.filter((loc) => loc?.district === filters?.district);
    }

    if (filters?.openOnly) {
      result = result?.filter((loc) => loc?.isOpen);
    }

    if (filters?.deliveryAvailable) {
      result = result?.filter((loc) => loc?.deliveryRadius > 0);
    }

    if (filters?.halalOnly) {
      result = result?.filter((loc) => loc?.halal);
    }

    if (filters?.newOnly) {
      result = result?.filter((loc) => loc?.isNew);
    }

    if (filters?.sortBy === 'name') {
      result?.sort((a, b) => a?.name?.localeCompare(b?.name));
    } else if (filters?.sortBy === 'rating') {
      result?.sort((a, b) => (b?.rating || 0) - (a?.rating || 0));
    }

    return result;
  }, [filters, locations]);

  const handleFilterChange = (key, value) => {
    if (key === 'reset') {
      setFilters({
        searchQuery: '',
        district: 'all',
        sortBy: 'nearest',
        openOnly: false,
        deliveryAvailable: false,
        halalOnly: false,
        newOnly: false
      });
    } else {
      setFilters((prev) => ({ ...prev, [key]: value }));
    }
  };

  const handleSearch = (query) => {
    setFilters((prev) => ({ ...prev, searchQuery: query }));
  };

  return (
    <>
      <Helmet>
        <title>Restoran Joylashuvi - Pizza Up | Toshkent bo'ylab filiallar</title>
        <meta name="description" content="Pizza Up restoranlarini Toshkent shahrida toping. Yetkazib berish xizmati, ish vaqti va maxsus taomlar haqida ma'lumot oling." />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />

        <main className="pt-20">
          <section className="bg-gradient-to-br from-primary/10 via-background to-accent/5 py-16">
            <div className="container mx-auto px-4">
              <div className="max-w-3xl mx-auto text-center space-y-4">
                <div className="inline-flex items-center space-x-2 bg-primary/10 px-4 py-2 rounded-full">
                  <Icon name="MapPin" size={20} color="var(--color-primary)" />
                  <span className="text-sm font-medium text-primary">Toshkent bo'ylab {locations?.length} ta filial</span>
                </div>
                <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground">
                  Bizning Restoranlar
                </h1>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Eng yaqin Pizza Up filialini toping va mazali pizzadan bahramand bo'ling. Har bir restoran o'zining noyob atmosferasi va mahalliy ta'mi bilan sizni kutmoqda.
                </p>
              </div>
            </div>
          </section>

          <section className="py-12 bg-surface">
            <div className="container mx-auto px-4">
              <StatsSection locations={locations} />
            </div>
          </section>

          <section className="py-12">
            <div className="container mx-auto px-4">
              <div className="flex flex-col lg:flex-row items-start justify-between gap-4 mb-8">
                <div>
                  <h2 className="font-display text-2xl font-bold text-foreground mb-2">
                    Barcha filiallar
                  </h2>
                  <p className="text-muted-foreground">
                    {filteredLocations?.length} ta restoran topildi
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`px-4 py-2 rounded-lg transition-all duration-300 flex items-center space-x-2 ${
                    viewMode === 'grid' ? 'bg-primary text-primary-foreground shadow-md' : 'bg-surface text-muted-foreground hover:bg-surface/80'}`
                    }>

                    <Icon name="Grid3x3" size={18} />
                    <span className="text-sm font-medium">Ro'yxat</span>
                  </button>
                  <button
                    onClick={() => setViewMode('map')}
                    className={`px-4 py-2 rounded-lg transition-all duration-300 flex items-center space-x-2 ${
                    viewMode === 'map' ? 'bg-primary text-primary-foreground shadow-md' : 'bg-surface text-muted-foreground hover:bg-surface/80'}`
                    }>

                    <Icon name="Map" size={18} />
                    <span className="text-sm font-medium">Xarita</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                <div className="lg:col-span-1">
                  <FilterPanel
                    filters={filters}
                    onFilterChange={handleFilterChange}
                    onSearch={handleSearch} />

                </div>

                <div className="lg:col-span-3">
                  {viewMode === 'grid' ?
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {filteredLocations?.map((location) =>
                    <div key={location?.id} onClick={() => setDetailsLocation(location)} className="cursor-pointer">
                          <LocationCard location={location} />
                        </div>
                    )}
                    </div> :

                  <MapView
                    locations={filteredLocations}
                    selectedLocation={selectedLocation}
                    onLocationSelect={setSelectedLocation} />

                  }

                  {filteredLocations?.length === 0 &&
                  <div className="bg-card rounded-xl shadow-md border border-border p-12 text-center">
                      <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                        <Icon name="SearchX" size={32} color="var(--color-muted-foreground)" />
                      </div>
                      <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                        Hech narsa topilmadi
                      </h3>
                      <p className="text-muted-foreground mb-6">
                        Qidiruv mezonlaringizga mos restoran topilmadi. Filtrlarni o'zgartiring yoki tozalang.
                      </p>
                      <button
                      onClick={() => handleFilterChange('reset', true)}
                      className="inline-flex items-center space-x-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors duration-300">

                        <Icon name="RotateCcw" size={18} />
                        <span>Filtrlarni tozalash</span>
                      </button>
                    </div>
                  }
                </div>
              </div>
            </div>
          </section>

          <section className="py-16 bg-gradient-to-br from-primary/5 via-background to-accent/5">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto bg-card rounded-2xl shadow-xl border border-border overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-2">
                  <div className="p-8 md:p-12 space-y-6">
                    <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center">
                      <Icon name="Headphones" size={28} color="var(--color-primary)" />
                    </div>
                    <div>
                      <h2 className="font-display text-3xl font-bold text-foreground mb-3">
                        Yordam kerakmi?
                      </h2>
                      <p className="text-muted-foreground leading-relaxed">
                        Bizning do'stona xizmat ko'rsatish jamoamiz sizga yordam berishga tayyor. Savollaringiz bo'lsa, biz bilan bog'laning.
                      </p>
                    </div>
                    <div className="space-y-4">
                      <a href="tel:+998712001000" className="flex items-center space-x-3 text-foreground hover:text-primary transition-colors duration-300">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                          <Icon name="Phone" size={20} color="var(--color-primary)" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Qo'ng'iroq qiling</p>
                          <p className="font-semibold">+998 71 200 1000</p>
                        </div>
                      </a>
                      <a href="mailto:info@pizzaup.uz" className="flex items-center space-x-3 text-foreground hover:text-primary transition-colors duration-300">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                          <Icon name="Mail" size={20} color="var(--color-primary)" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Email yuboring</p>
                          <p className="font-semibold">info@pizzaup.uz</p>
                        </div>
                      </a>
                    </div>
                  </div>
                  <div className="bg-gradient-to-br from-primary/20 to-accent/20 p-8 md:p-12 flex items-center justify-center">
                    <div className="text-center space-y-4">
                      <Icon name="Clock" size={64} color="var(--color-primary)" className="mx-auto" />
                      <div>
                        <p className="text-sm font-medium text-muted-foreground mb-1">Ish vaqti</p>
                        <p className="text-2xl font-bold text-foreground">10:00 - 23:00</p>
                        <p className="text-sm text-muted-foreground mt-2">Har kuni</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        <Footer />

        {detailsLocation &&
        <LocationDetails
          location={detailsLocation}
          onClose={() => setDetailsLocation(null)} />

        }
      </div>
    </>);

};

export default RestaurantLocator;