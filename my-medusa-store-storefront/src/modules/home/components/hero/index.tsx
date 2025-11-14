import { Github } from "@medusajs/icons"
import { Button, Heading } from "@medusajs/ui"
import BannerCarousel from "@modules/common/components/banner-carousel"

const Hero = () => {

      const slides = [
        {
            img_landscape: "/hero/1_landscape.png",
            img_portrait: "/hero/1_portrait.png",
            redirect_path: "/store",
        },
        {
            img_landscape: "/hero/2_landscape.png",
            img_portrait: "/hero/2_portrait.png",
            redirect_path: "/store",
        },
        {
            img_landscape: "/hero/3_landscape.png",
            img_portrait: "/hero/3_portrait.png",
            redirect_path: "/store",
        },
    ]


  return (
    <div className="h-[75vh] w-full border-b border-ui-border-base relative bg-ui-bg-subtle">
      <div className="absolute inset-0 z-10 flex flex-col justify-center items-center text-center small:p-32 gap-6">

        <img src="https://cava-central.netlify.app/logo.jpg" alt="logo" className=" w-24 md:w-32 xl:w-36" />







        
        {/* <span>
          <Heading
          level="h1"
            className="text-3xl leading-10 text-ui-fg-base font-normal"
            >
            House of Wines
          </Heading>
          <Heading
          level="h2"
          className="text-3xl leading-10 text-ui-fg-subtle font-normal"
          >
          Cava Central
          </Heading>
          </span>
          */}
        {/* <a
          href="https://github.com/medusajs/nextjs-starter-medusa"
          target="_blank"
          >
          <Button variant="secondary">
          View on GitHub
          <Github />
          </Button>
          </a> */}
      </div>
      <BannerCarousel slides={slides} />
    </div>
  )
}

export default Hero
