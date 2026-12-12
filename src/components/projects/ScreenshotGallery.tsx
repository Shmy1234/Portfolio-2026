"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Maximize2, X } from "lucide-react";
import Image from "next/image";
import { useId } from "react";

interface Screenshot {
  src: string;
  caption: string;
}

function ScreenshotFigure({ screenshot, index }: { screenshot: Screenshot; index: number }) {
  const captionId = useId();
  const { src, caption } = screenshot;

  return (
    <figure className="min-w-0">
      <Dialog.Root>
        <Dialog.Trigger asChild>
          <button
            type="button"
            aria-label={`Enlarge screenshot ${index + 1}`}
            aria-describedby={captionId}
            className="block w-full overflow-hidden rounded-md border border-border bg-card text-left hover:border-accent"
          >
            <span className="relative block aspect-[4/3]">
              <Image
                src={src}
                alt=""
                fill
                sizes={index === 0 ? "(min-width: 768px) 580px, 100vw" : "(min-width: 768px) 290px, 100vw"}
                className="object-cover object-top"
                priority={index === 0}
              />
            </span>
            <span className="flex min-h-11 items-center gap-2 border-t border-border px-3 text-sm font-medium text-accent">
              <Maximize2 className="size-4" aria-hidden="true" />
              Enlarge screenshot
            </span>
          </button>
        </Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[60] bg-black/75" />
          <Dialog.Content className="fixed left-1/2 top-1/2 z-[70] flex max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-5xl -translate-x-1/2 -translate-y-1/2 flex-col rounded-lg border border-border bg-background shadow-lg">
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3 border-b border-border p-4">
              <div>
                <Dialog.Title className="text-xl">Screenshot {index + 1}</Dialog.Title>
                <Dialog.Description className="mt-1 text-sm text-secondary">{caption}</Dialog.Description>
              </div>
              <Dialog.Close
                className="grid size-11 place-items-center rounded-md border border-border text-foreground hover:border-accent"
                aria-label="Close screenshot"
              >
                <X className="size-5" aria-hidden="true" />
              </Dialog.Close>
            </div>
            <div
              className="min-h-0 overflow-auto overscroll-contain bg-card p-2 outline-offset-[-3px] sm:p-4"
              role="region"
              aria-label="Screenshot preview"
              tabIndex={0}
            >
              <Image src={src} alt="" unoptimized width={1280} height={900} className="mx-auto h-auto w-auto max-w-full" />
            </div>
            <div className="border-t border-border px-4">
              <a
                href={src}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center text-sm font-medium text-accent underline underline-offset-4"
              >
                Open original image
              </a>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
      <figcaption id={captionId} className="mt-2 max-w-prose text-sm leading-relaxed text-muted-foreground">
        {caption}
      </figcaption>
    </figure>
  );
}

export function ScreenshotGallery({ screenshots }: { screenshots: Screenshot[] }) {
  return (
    <div className={`grid items-start gap-6 ${screenshots.length > 1 ? "md:grid-cols-[2fr_1fr]" : ""}`}>
      {screenshots.map((screenshot, index) => (
        <ScreenshotFigure key={screenshot.src} screenshot={screenshot} index={index} />
      ))}
    </div>
  );
}
