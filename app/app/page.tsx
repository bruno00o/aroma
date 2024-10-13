import WordFadeIn from "@/components/ui/word-fade-in";
// import HeroVideoDialog from "@/components/ui/hero-video-dialog";
import BlurFade from "@/components/ui/blur-fade";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import ShimmerButton from "@/components/ui/shimmer-button";
import Image from 'next/image'

export default function Home() {
  return (
    <>
      <header className="sticky top-0 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6 z-10 bg-opacity justify-between">
        <Link href="/" className="text-xl font-bold flex items-center gap-2">
          <Image src={`/favicon.svg`} alt="Logo Aroma" width="32" height="32" />
          Aroma
        </Link>
        <Link href="/login">
          <Button className="ml-auto">Se connecter</Button>
        </Link>
      </header>
      <div className="flex flex-col items-center justify-center gap-10 p-8 md:p-12 mt-10 md:mt-20">
        <WordFadeIn className="max-w-lg" words="Remplace ADE avec Aroma" />
        <BlurFade delay={0.35} inView>
          <h2 className="text-2xl text-center">
            Organise toi cette année à l&apos;université, suis ton emploi du temps et celui de tes amis
          </h2>
        </BlurFade>
        <BlurFade delay={0.35} inView>
          <Link href="/login">
            {/* <ShimmerButton borderRadius="0.5rem" background={document.body.classList.contains('dark') ? "rgba(59, 130, 246, 1)" : "rgba(37, 99, 235, 1)"}>
              Commencer
            </ShimmerButton> */}
            <ShimmerButton borderRadius="0.5rem" background={"rgba(23, 28, 143, 1)"}>
              Commencer
            </ShimmerButton>
          </Link>
        </BlurFade>
        {/* <BlurFade delay={0.5} inView>
          <div className="relative mt-6 max-w-screen-lg">
            <HeroVideoDialog
              className="dark:hidden block"
              animationStyle="from-center"
              videoSrc="https://www.youtube.com/embed/qh3NGpYRG3I?si=4rb-zSdDkVK9qxxb"
              thumbnailSrc="https://startup-template-sage.vercel.app/hero-light.png"
              thumbnailAlt="Hero Video"
            />
          </div>
        </BlurFade> */}
      </div>
    </>
  );
}
