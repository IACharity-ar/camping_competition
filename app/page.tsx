export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#063F36] text-white">
      <section className="relative flex min-h-screen items-center justify-center px-6 py-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#0A6152_0%,#063F36_45%,#032B25_100%)]" />
        <div className="absolute left-10 top-10 h-32 w-32 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute bottom-10 right-10 h-44 w-44 rounded-full bg-[#F2C94C]/20 blur-3xl" />

        <div className="relative z-10 grid w-full max-w-6xl items-center gap-10 lg:grid-cols-2">
          <div className="space-y-8 text-center lg:text-right">
            <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/10 px-5 py-2 text-sm text-white/90 backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-[#F2C94C]" />
              منصة أسئلة تفاعلية مباشرة
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl font-black leading-tight md:text-6xl">
                Quiz Arena
                <span className="block text-[#F2C94C]">Live</span>
              </h1>

              <p className="mx-auto max-w-xl text-lg leading-8 text-white/80 lg:mx-0">
                فعالية تفاعلية لـ 100 مشارك، يجاوبون من الموبايل،
                والأسئلة تظهر على شاشة كبيرة مع نقاط، ترتيب مباشر، وفائز نهائي.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <a
                href="/admin"
                className="rounded-2xl bg-[#F2C94C] px-7 py-4 text-center font-bold text-[#063F36] transition hover:scale-105"
              >
                لوحة التحكم
              </a>

              <a
                href="/join"
                className="rounded-2xl border border-white/20 bg-white/10 px-7 py-4 text-center font-bold text-white backdrop-blur transition hover:bg-white/20"
              >
                دخول المشاركين
              </a>

              <a
                href="/screen"
                className="rounded-2xl border border-white/20 px-7 py-4 text-center font-bold text-white transition hover:bg-white/10"
              >
                شاشة العرض
              </a>
            </div>
          </div>

          <div className="mx-auto w-full max-w-md">
            <div className="rounded-[2rem] border border-white/15 bg-white/10 p-6 shadow-2xl backdrop-blur-xl">
              <div className="rounded-[1.5rem] bg-white p-8">
                <img
                  src="/iac-logo.png"
                  alt="IAC Logo"
                  className="mx-auto h-44 w-auto object-contain"
                />
              </div>

              <div className="mt-6 space-y-4">
                <div className="rounded-2xl bg-white/10 p-5">
                  <p className="text-sm text-white/60">عدد المشاركين</p>
                  <p className="mt-1 text-3xl font-black">100</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-white/10 p-5">
                    <p className="text-sm text-white/60">الأسئلة</p>
                    <p className="mt-1 text-2xl font-black">20</p>
                  </div>

                  <div className="rounded-2xl bg-white/10 p-5">
                    <p className="text-sm text-white/60">الفائز</p>
                    <p className="mt-1 text-2xl font-black text-[#F2C94C]">1</p>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#F2C94C]/40 bg-[#F2C94C]/10 p-5">
                  <p className="text-sm leading-7 text-white/85">
                    الهوية البصرية مأخوذة من لون اللوغو الأساسي مع طابع رسمي
                    وحديث مناسب لفعالية تفاعلية.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}