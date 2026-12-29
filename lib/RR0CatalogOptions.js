/** @import {RR0CaseCatalogOptions} from "./RR0CaseCatalog.js" */

export class RR0CatalogOptions {
  /**
   * @type {RR0CaseCatalogOptions}
   */
  cases

  /**
   * The site to fetch people from (the one of cases, by default).
   *
   * @type {string|URL|undefined}
   */
  baseUrl

  /**
   * @readonly
   * @member {string}
   */
  peopleDirsFile
}
