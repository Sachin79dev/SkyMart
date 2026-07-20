import React from "react";

const Homepage = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div class="relative overflow-hidden rounded-3xl bg-[#111] border border-white/8 p-8 sm:p-12 mb-10">
        {/* <div class="absolute inset-0 pointer-events-none overflow-hidden">
          <div class="absolute -top-16 -right-16 w-80 h-80 bg-volt/8 rounded-full blur-3xl"></div>
          <div class="absolute bottom-0 left-1/4 w-60 h-60 bg-volt/4 rounded-full blur-3xl"></div>
          <div
            class="absolute inset-0 opacity-[0.03]"
            style="background-image: linear-gradient(rgb(200, 244, 0) 1px, transparent 1px), linear-gradient(90deg, rgb(200, 244, 0) 1px, transparent 1px); background-size: 40px 40px;"
          ></div>
        </div> */}
        <div class="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8">
          <div>
            <p class="text-volt/70 text-sm font-body tracking-widest uppercase mb-3">
              Good evening 👋
            </p>
            <h1 class="font-heading font-bold text-4xl sm:text-5xl text-white leading-tight mb-4">
              Welcome back,<span class="text-volt block">Sachin!</span>
            </h1>
            <p class="text-white/40 font-body max-w-md">
              Discover today's picks — hand-curated products across electronics,
              fashion, and more.
            </p>
            <div class="flex gap-3 mt-6 flex-wrap">
              <a class="btn-volt flex items-center gap-2" href="/products">
                Shop Now{" "}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke-linejoin="round"
                  class="lucide lucide-arrow-right"
                >
                  <path d="M5 12h14"></path>
                  <path d="m12 5 7 7-7 7"></path>
                </svg>
              </a>
              <a class="btn-ghost flex items-center gap-2" href="/products">
                View All Products
              </a>
            </div>
          </div>
          <div class="shrink-0 flex flex-col gap-3">
            <div class="bg-volt/10 border border-volt/20 rounded-2xl px-6 py-4 text-center">
              <p class="font-heading font-bold text-4xl text-volt">20+</p>
              <p class="text-white/40 text-xs font-body mt-1">
                Products Available
              </p>
            </div>
            <div class="bg-white/4 border border-white/8 rounded-2xl px-6 py-4 text-center">
              <p class="font-heading font-bold text-2xl text-white">Free</p>
              <p class="text-white/40 text-xs font-body mt-1">
                Delivery on ₹999+
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Homepage;
