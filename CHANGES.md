# Changes

This list does not include all the tiny, e.g., editorial changes, only the changes in the features and more important bug issues.

## Version 1.14.0

- Added the property context feature: referencing an external context for that property instead of, or additional to, a full blown property scope context. See https://github.com/w3c/yml2vocab/issues/64.
- Introduced the `simplified` flag to affect the generated context. See https://github.com/w3c/yml2vocab/issues/70.

## Version 1.13.1

- Context files are run through a canonicalize step before pretty print.

## Version 1.13.0

- Added the `scope` property to individuals, listing properties; the individual is added as part of the property context(s). Unless the `vocab` value is used in lieu of a property name, the individual does not appear in the top level context. See https://github.com/w3c/yml2vocab/issues/65.
- Optionally, a mermaid diagram can be generated. It (mis)uses the [class diagram](https://mermaid.js.org/syntax/classDiagram.html) feature of mermaid.

## Version 1.12.0

- Introduced the `html_class` feature. See readme for details.
- The value of `container` can also be `language`, to denote a [language map](https://www.w3.org/TR/json-ld11/#dfn-language-map).
- Allow a `vocab` value in lieu of a class name for the `scope`. This means the term is put on the top level context, too, even if it appears in scope context(s).
- Introduced the `property_scope` feature, to generate property scoped contexts.
- Introduced the `context_null` feature for properties, to clear inherited contexts.
- A `vocab` value in the property range, while ignored for RDFS, generates `"@type":"@vocab"`.

## Version 1.11.0

- The `scope` key is added for a property, listing classes: the property is added as part of a scoped context for the class even if it is not part of the property's domain. This is especially useful for external terms. This feature is relevant for the generated context (if applicable). See https://github.com/w3c/yml2vocab/issues/57.
- If a term sets the `context` property to `none`, then it will not be added to the generated context (if applicable). (That was a bug)
- A new, optional `@protected` key is added to the `json_ld` block on whether the generated context and scoped context should include a `"@protected":true`. Default is `true`.
- The subclasses are also displayed, to allow for a better navigation among classes. See https://github.com/w3c/yml2vocab/pull/60.
- A `meta` has been added to the template to display a button on an example, linking to a json-ld playground with the content. See https://github.com/w3c/yml2vocab/pull/60.
- A `meta` has been added to the template, to control whether individuals are re-grouped in subsections referring to the types of the individuals. See https://github.com/w3c/yml2vocab/pull/60.
- The property range term `localizableString` has been added as a shorthand for `[xsd:string, rdf:langString, rdf:dirLangString]` with `range_union` set to `true`.

## Version 1.10.4

- Adding the `open_enumeration` feature, see https://github.com/w3c/yml2vocab/pull/54.

## Version 1.9.4

- Handling https://github.com/w3c/yml2vocab/issues/49: while this is a bug, its handling changed the shape of the generated JSON-LD. The structure of the generated JSON-LD has to make use of the `@graph` feature of JSON-LD, to isolate the context mention handling(s). To make it complete, _all_ items have been put into a separate `@included` array, which made the generated JSON-LD cleaner: there is no need to use the hack, relying on the inverse property of `rdfs:isDefinedBy`. The generated JSON-LD (and YAML-LD) is very similar to the Turtle version of the vocabulary. (In this situation, `@included` is interchangeable with `@graph`, but it bypasses the semantic ambiguity of the latter).

## Version 1.9.0

- Added the option to generate, if needed, a `@vocab` statement into the generated context files, with the value set to the official URL for the vocabulary. This makes the vocabulary easily extensible in JSON-LD, though possibly creating uncontrolled vocabulary terms on the fly, which may lead to security issues.
- Added the command line flag `-y` to generate the vocabulary in YAML-LD format, too (alongside Turtle and JSON-LD).
- Updated tsconfig.json to work with TS 7

## Version 1.8.2

- If applicable, the reference to the generated context file is, if requested via an appropriate ID in the template, added to the HTML content.
- [Bug, sort of] Using `@import` in the generated json-ld context turned out to be brittle. Changed the context to an array, with the generated portion preceded by the list of "imported" context files (if applicable).
- Special actions when the `rdf:langString` or `rdf:dirLangString` are part of the range:
    - both are added to the range (if necessary) as a future-proof feature eyeing towards RDF 1.2
    - if these types are part of an array of range references, and the `range_union` flag is not set to `true`, an error is raised, because that is the only way these can work in practice
    - in the generated context the property should only have an `id` (i.e., no datatype is added, even if it is combined with `xsd:string`); otherwise the language/directions tags will be ignored

## Version 1.8.1

- A term that is defined with a bona fide URL must be referred to from the HTML output with that URL (not with a local reference with a hash)

## Version 1.8.0

- Added the `upper_union` feature, introduced in 1.7.1, for datatypes, too.

## Version 1.7.1

- Added the `import` block to the `json_ld` top level block, to allow adding a `@import` statement with one or more URI-s at the top of the generated context file.
- When generating a context file with an aliased term (see the `known_as` property) extra information added to the generated HTML file.
- Added the capability to handle HTML templates containing HTML fragments only. The result can be imported into a specification instead of keeping it as a separate file.
- Introduced the `upper_union` and `range_union` boolean flags for classes and, respectively, properties. If set to `true`, the superclass, respectively range settings with several class references mean the _disjunction_ of the classes, as opposed to the (default) _conjunction_. This formally affects the turtle and json-ld versions of the vocabulary (which use the `owl:unionOf` construct); the HTML description uses now the ⊓ and ⊔ characters to denote these. This allows to say: "instances of this class are of type either this, this, or this".
- Introduced the `one_of` keys for classes, datatypes, and property ranges. The values list the possible individuals for a class (including a range), and the possible string values for a datatype derived from `xsd:string`. Furthermore, the `pattern` key for a datatype can hold a regular expression restricting the acceptable string value.
- Some minor optimization (e.g., removal of unnecessary prefix definition from the generated html/turtle/jsonld).
- Re-edited the README.md file to make it somewhat more readable.

## Version 1.7.0

- The package does not generate RDFa anymore. The usage of RDFa in the HTML represented a significant burden on the code itself, and also made the generated HTML messy. All this for no real benefit: RDFa is very rarely used these days. Instead, the JSON-LD and Turtle versions of the vocabulary are linked from the HTML header as alternate representations.
- All the generated files (HTML, Turtle, JSON-LD) are formatted by, partially, taking into account a possible [`.editorconfig`](https://spec.editorconfig.org) file regarding indentation size and some more, minor control statements.
- Added the `container` key for properties, with a possible value of `set` or `list`. These values appear, for the specific property, in the generated JSON-LD `@context` file. In the `list` case it will also affect the range of the property (which is set to `rdf:List`).
- Added the `json_ld` top level block with the `alias` block, defining keys to alias some JSON-LD keywords in the generated context file.

## Version 1.6.0

- A systematic re-write of the internals, triggered by the introduction of external terms. Previously, all cross-references (e.g., range, superclass, etc.) were done using the identifier of the terms. That led to lots of ugly code differentiating between terms defined in the vocab and curies appearing as, say, ranges. This situation was made worse by external terms.

    This version uses RDFTerm interfaces (and its extensions for classed, properties, etc) overall. As it should from a modeling purposes: the array of ranges refer to an array of RDF Classes, superproperties to Properties, etc. This made the code cleaner and many of the ugly code disappeared.

- A minor change for the JSON-LD Context generation. It does happen that the name used in the context file should be different than what the official label is. Eg., `keyAgreement` vs. `keyAgreementMethod`. This is ugly but sometimes necessary for backward compatibility reasons. A new key in yml, `knownAs`, may be used to set this alternative name. It is used exclusively in the context generation.

## Version 1.5.0 - 1.5.6

- Adding the "external" term feature. Terms that are not formally defined in the vocabulary, but added explicitly to make cross references more understandable and appear in the context file. Typical case are `schema.org` terms that are used all over the place.
- The code has been made fully compatible with [deno](https://deno.land). With the presence of a `deno.json` file for handling imports, the same code can be used with node.js/npm and deno interchangeably.
- The JSON-LD `@context` generation aspect has been significantly improved and debugged, to make it really usable by smaller projects.

## Version 1.4.8

- Adding the possibility of explicitly setting a resource type via the (new) `type` property.

## Version 1.4.7

- Adding information on `@context` files

## Version 1.4.6

- Label is now optional

## Version 1.4.5

- Error in the namespace for `Property` (see https://github.com/w3c/yml2vocab/issues/16)

## Version 1.4.4

- Adding the possibility to define datatypes

## Version 1.4.3

- Bug handling...

## Version 1.4.2

- Minor improvement on the generated JSON vs language handling (thanks to @pchampin).

## Version 1.4.1

- The default value set for `status` was set to `reserved`, rather than `stable`.

## Version 1.4.0

- Instead of the (binary) `deprecated` flag this version uses the `status` value in the yml file whose value can be `stable`, `reserved`, and `deprecated`. The terms are marked up as such in the final vocabulary, and the HTML output separates these three classes into separate to-level sections.

    This feature is backward compatible with `deprecated`; older vocabularies that use that flag would still work, but the value of `status` has a higher priority.
- Introduction of a `defined_by` term: a URL referring to the formal definition of the term in another document.


## Version 1.3.2

- Added more cross-references to the HTML output, to make the end result more useful:
  - the class definitions include a further set of information about the properties (in the same vocabulary) that refer to that class either through the range or the domain statements
  - the references to classes and properties (e.g., in range or subproperty statements) are now hyperlinks. That is also true if external vocabularies are used with a prefix
- Handled a bug whereby the generated turtle always referred to the same top level vocabulary instead of using the one set in the vocabulary description itself.


## Version 1.3.1

- Minor code improvements: separating the schema into its own files, better error handling through `Promise.allSettled`, and also retrofitting some changes required by the `deno` version (which is more strict than the standard `tsc`)

## Version 1.3.0

### Major changes

- The content of the `comment` field is now considered as an HTML fragment. For most of the vocabularies it does not have any consequence now, because those descriptions/comments are a single paragraph anyway. However, if line feeds or other tricks are used to force some formatting, those should be redone in bona fide HTML.
    The RDF version of the ontologies use the `rdf:HTML` data type and therefore keep those structures in the official RDF definition, too.


## Version 1.2.0

### Major changes

- Added the (optional) generation of a JSON-LD `@context` file
- Added, in the YAML format, the possibility for a `dataset` entry on properties, resulting in the `"@container":"@graph"` statement in the generated context

### Minor changes, bug fixes

- Better use of the Commander package for the CLI
- Some CSV leftover still persisted in the README.md file...
- Adopted some naming conventions from the airbnb style file.

## Version 1.1

- Restructured the HTML output: each term in its own subsection instead of into a table (this gives more space for the content)
- Added the possibility to add one or more examples into the YML file
- The YAML content is checked with a built-in JSON Schema before processing further
