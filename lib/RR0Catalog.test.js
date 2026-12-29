import { beforeEach, describe, test } from "node:test"
import assert from "node:assert"
import { RR0Catalog } from "./RR0Catalog.js"

describe("RR0Catalog", () => {
  /**
   * @type {RR0Catalog}
   */
  let catalog

  beforeEach(async () => {
    catalog = new RR0Catalog()
  })

  test("fetchCase", async () => {
    const cases = await catalog.getCases()
    const casesFiles = cases.files
    const roswellCase = casesFiles.find(url => url.includes("/Roswell/"))
    const firstCase = await cases.fetch(roswellCase)
    assert.equal(firstCase.title, "Roswell")
  })

  test("fetchPeople", async () => {
    const peopleFiles = await catalog.getPeople()
    const mantellPeople = peopleFiles.find(url => url.includes("/MantellThomas/"))
    const firstPeople = await catalog.fetchPeople(mantellPeople)
    assert.equal(firstPeople.title, "Mantell, Thomas Francis")
  })

  describe("options", () => {
    /**
     * @type {string[]}
     */
    let fetched

    beforeEach(t => {
      fetched = []
      t.mock.method(globalThis, "fetch", async url => {
        fetched.push(url.toString())
        return { json: async () => ["some/dir"] }
      })
    })

    test("default to rr0.org", async () => {
      assert.deepEqual(await catalog.getPeople(), ["some/dir/people.json"])
      await catalog.getCases()
      assert.deepEqual(fetched, ["https://rr0.org/peopleDirs.json", "https://rr0.org/casesDirs.json"])
    })

    test("people come from the site of cases", async () => {
      const other = new RR0Catalog({ cases: { baseUrl: "https://example.org" } })
      await other.getPeople()
      await other.getCases()
      assert.deepEqual(fetched, ["https://example.org/peopleDirs.json", "https://example.org/casesDirs.json"])
    })

    test("a single base URL for cases and people", async () => {
      const other = new RR0Catalog({ baseUrl: "https://example.org" })
      await other.getPeople()
      await other.getCases()
      assert.deepEqual(fetched, ["https://example.org/peopleDirs.json", "https://example.org/casesDirs.json"])
    })
  })
})
