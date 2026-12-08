import {
  siAndroidstudio,
  siCss,
  siFigma,
  siHibernate,
  siHtml5,
  siJavascript,
  siLinux,
  siMysql,
  siOpenjdk,
  siPhp,
  siTidb,
  siTypescript,
  siWordpress,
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
  hibernate: siHibernate.path,
  html5: siHtml5.path,
  javascript: siJavascript.path,
  linux: siLinux.path,
  mysql: siMysql.path,
  openjdk: siOpenjdk.path,
  php: siPhp.path,
  tidb: siTidb.path,
  typescript: siTypescript.path,
  wordpress: siWordpress.path,
}
