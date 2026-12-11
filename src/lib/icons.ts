import {
  siAndroidstudio,
  siCss,
  siFigma,
  siGoogleanalytics,
  siHibernate,
  siHtml5,
  siJavascript,
  siLinux,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siOpenjdk,
  siPhp,
  siPostgresql,
  siPosthog,
  siPrisma,
  siReact,
  siTailwindcss,
  siTidb,
  siTypescript,
  siWordpress,
  siXendit,
} from 'simple-icons'

/**
 * Simple Icons slug -> SVG path (24x24). Only the icons imported here end up in the bundle.
 * To show a new logo in the Stack rail, import it above and add its slug below;
 * an unknown slug is shown as the text symbol "{ }".
 */
export const iconPaths: Record<string, string> = {
  androidstudio: siAndroidstudio.path,
  css: siCss.path,
  figma: siFigma.path,
  googleanalytics: siGoogleanalytics.path,
  hibernate: siHibernate.path,
  html5: siHtml5.path,
  javascript: siJavascript.path,
  linux: siLinux.path,
  mysql: siMysql.path,
  nextdotjs: siNextdotjs.path,
  nodedotjs: siNodedotjs.path,
  openjdk: siOpenjdk.path,
  php: siPhp.path,
  postgresql: siPostgresql.path,
  posthog: siPosthog.path,
  prisma: siPrisma.path,
  react: siReact.path,
  tailwindcss: siTailwindcss.path,
  tidb: siTidb.path,
  typescript: siTypescript.path,
  wordpress: siWordpress.path,
  xendit: siXendit.path,
}
