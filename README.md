

- [1. Generate RDFS vocabulary files from YAML](#1-generate-rdfs-vocabulary-files-from-yaml)
  - [1.1. Introduction](#11-introduction)
  - [1.2. Definition of the vocabulary in the YAML file](#12-definition-of-the-vocabulary-in-the-yaml-file)
    - [1.2.1. General vocabulary blocks](#121-general-vocabulary-blocks)
      - [1.2.1.1. Vocabulary constants —`vocab` block](#1211-vocabulary-constants-vocab-block)
      - [1.2.1.2. CURIE prefixes — `prefix` block](#1212-curie-prefixes--prefix-block)
      - [1.2.1.3. Vocabulary metadata —`ontology` block](#1213-vocabulary-metadata-ontology-block)
    - [1.2.2. Ontology term blocks](#122-ontology-term-blocks)
      - [1.2.2.1. Common term entries](#1221-common-term-entries)
      - [1.2.2.2. Class definitions —`class` block](#1222-class-definitions-class-block)
      - [1.2.2.3. Property definitions — `property` block](#1223-property-definitions--property-block)
      - [1.2.2.4. Individual definitions —`individual` block](#1224-individual-definitions-individual-block)
      - [1.2.2.5. Datatype definitions — `datatype` block](#1225-datatype-definitions--datatype-block)
  - [1.3. Control for the generated `@context`](#13-control-for-the-generated-context)
    - [1.3.1. General JSON-LD context data — `json_ld` block](#131-general-json-ld-context-data--json_ld-block)
    - [1.3.2 Common term entries for the generated `@context`](#132-common-term-entries-for-the-generated-context)
    - [1.3.3 Property definitions entries for the generated `@context`](#133-property-definitions-entries-for-the-generated-context)
    - [1.3.4 Individual definitions entries for the generated `@context`](#134-individual-definitions-entries-for-the-generated-context)
  - [1.4 Mermaid diagrams](#14-mermaid-diagrams)
    - [1.4.1 General Mermaid data — the `mermaid` block](#141-general-mermaid-data--the-mermaid-block)
    - [1.4.2 Class/property/individual term entries for the generated mermaid diagram](#142-classpropertyindividual-term-entries-for-the-generated-mermaid-diagram)
    - [1.4.2 Templating the mermaid diagram](#142-templating-the-mermaid-diagram)
  - [1.5 Formatting the output files](#15-formatting-the-output-files)
  - [1.6. Formatting the HTML output](#16-formatting-the-html-output)
    - [1.6.1. HTML templating](#161-html-templating)
    - [1.6.2 Output control via `<meta>`](#162-output-control-via-meta)
      - [1.6.2.1 Grouping individuals](#1621-grouping-individuals)
      - [1.6.2.2 Control of a JSON-LD playground reference for examples](#1622-control-of-a-json-ld-playground-reference-for-examples)
        - [1.6.2.2.1 Styling the JSON-LD playground button](#16221-styling-the-json-ld-playground-button)
- [2. Installation and use](#2-installation-and-use)
  - [2.1. Running the script on a command line](#21-running-the-script-on-a-command-line)
    - [2.1.1. NPM + node.js](#211-npm--nodejs)
    - [2.1.2. Deno](#212-deno)
    - [2.1.3. Command line argument](#213-command-line-argument)
  - [2.2. Running from a Javascript/TypeScript program](#22-running-from-a-javascripttypescript-program)
    - [2.2.1. Usage with node.js](#221-usage-with-nodejs)
      - [2.2.1.1. Usage with deno](#2211-usage-with-deno)
- [3. Cloning the repository](#3-cloning-the-repository)
  - [3.1. Content of the directory](#31-content-of-the-directory)
- [4. Acknowledgement](#4-acknowledgement)


# 1. Generate RDFS vocabulary files from YAML

## 1.1. Introduction

This script in this module converts a simple [RDF](https://www.w3.org/TR/rdf11-concepts/) vocabulary, described in [YAML](https://yaml.org/spec/1.2.2/), into a formal [RDFS](https://www.w3.org/TR/rdf-schema/) in [JSON-LD](https://www.w3.org/TR/json-ld11/), [Turtle](https://www.w3.org/TR/turtle/), optionally in [YAML-LD](https://www.w3.org/TR/yaml-ld-10/), and HTML. Optionally, a simple [JSON-LD `@context`](https://www.w3.org/TR/json-ld11/#the-context) is also generated for the vocabulary. Neither the script nor the YAML format is prepared for complex vocabularies; its primary goal is to simplify the generation of simple, straightforward RDFS vocabularies not requiring, for instance, sophisticated OWL statements.

The script is also capable of generating a simple class diagram in [Mermaid](https://mermaid.js.org). The mermaid classes correspond to RDFS Classes, subclassing and relationships among RDFS classes (including type relationships) are added to the diagram. Properties that map to data, or to classes not in the vocabulary, are just listed as members of the Mermaid classes in their domains or context scopes. (This diagram is only an illustration, it should not be considered as an exhaustive depiction of the vocabulary.)

When running, the script relies on three files:

1. The `vocabulary.yml` file, containing the definition for the vocabulary entries. (It is also possible to use a different name for the YAML file, see below.)
2. The `template.html` file, used to create the HTML file version of the vocabulary. (It is also possible to use a different name for the template file, see below.) The template may also be an HTML fragment (ie, without the `<html>`, `<head>`, etc.), which comes handy if the generated fragment is to be included into the full specification as, say, an Appendix. Note that if a fragment is used, the `defined_by` entries use only the fragment part of the URL in the generated code (the URL is supposed to refer to the specification file itself).
3. Optionally, a template `template.mmd` Mermaid file; the `<<VOCAB>>>` string is replaced by the generated Mermaid statements. This file is optional; the code includes a reasonable default.

## 1.2. Definition of the vocabulary in the YAML file

The vocabulary is defined in a YAML file, which contains several block sequences with the following keys:  `vocab`, `prefix`, `ontology`, `class`, `property`, `individual`,`datatype`, and `json_ld`. Only the `vocab` and `ontology` blocks are _required_, all others are optional.

Each block sequence consists of blocks with a number of keys, depending on the specific block. The interpretation of these key/value pairs may depend on the top level block where they reside, but some have a common interpretation. The detailed specification of the keys and values are as follows.

### 1.2.1. General vocabulary blocks

#### 1.2.1.1. Vocabulary constants —`vocab` block

Constants for the vocabulary being defined. ***This block is required***.

<table>
    <thead>
        <tr>
            <th>Key</th>
            <th>Possible values</th>
            <th>Description</th>
            <th>Required?</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td><code>id</code></td>
            <td>prefix string</td>
            <td>
                Provides a prefix that can be used in the vocabulary
                description and in the generated RDF serializations, e.g., for
                cross-references.
            </td>
            <td>Yes</td>
        </tr>
        <tr>
            <td><code>value</code></td>
            <td>URL</td>
            <td>The official URL for the vocabulary.</td>
            <td>Yes</td>
        </tr>
        <tr>
            <td><code>context</code></td>
            <td>URL</td>
            <td>
                Provides a default <code>@context</code> file reference, used by all terms unless locally overwritten.
            </td>
            <td>Yes if the template file contains a context section, otherwise no.</td>
        </tr>
    </tbody>
</table>


Example:

```yaml
vocab:
    id: ex
    value: https://example.org/vocabulary#
    context: https://example.org/context.jsonld
```

#### 1.2.1.2. CURIE prefixes — `prefix` block

List of CURIE prefix definitions for each external vocabulary being used. Each entry is as follows:

| Key   | Possible values | Description                                                                                                     | Required? |
| ----- | --------------- | --------------------------------------------------------------------------------------------------------------- | --------- |
| `id`  | prefix string   | Provides a CURIE prefix that can be used in the vocabulary description and in the generated RDF serializations. | Yes       |
| value | URL             | The URL for the external vocabulary                                                                             | Yes       |

Example:

```yaml
prefix:
    - id: oa
      value: http://www.w3.org/ns/oa#

    - id: as
      value: http://www.w3.org/ns/activitystreams#
```

Some id/value pairs are defined by default, and it is not necessary to define them here. These are:

| Prefix   | URL                                           |
| :------- | :-------------------------------------------- |
| `dc`     | `http://purl.org/dc/terms/`                   |
| `owl`    | `http://www.w3.org/2002/07/owl#`              |
| `rdf`    | `http://www.w3.org/1999/02/22-rdf-syntax-ns#` |
| `rdfs`   | `http://www.w3.org/2000/01/rdf-schema#`       |
| `xsd`    | `http://www.w3.org/2001/XMLSchema#`           |
| `schema` | `http://schema.org/`                          |
| `foaf`   | `http://xmlns.com/foaf/0.1/`                  |


#### 1.2.1.3. Vocabulary metadata —`ontology` block

Definition of “ontology properties”, that is, statements made about the vocabulary itself. These are added to the top level definition of the ontology in the generated files. ***This block is required***.

The block is a list of property/value pairs; each entry is as follows:

| Key        | Possible values | Description                                                       | Required? |
| ---------- | --------------- | ----------------------------------------------------------------- | --------- |
| `property` | CURIE           | Possible values: `dc:title`, `dc:description`, and `rdfs:seeAlso` | Yes       |
| `value`    | URL or string   | The value of the property.                                        | Yes       |

Example:

```yaml
ontology:
    - property: dc:title
      value: EPUB Annotations vocabulary

    - property: dc:description
      value: See also <a href="http://example.org/explanation">further details</a.

    - property: rdfs:seeAlso
      value: https://exampl.org/description
```


It is good practice to provide, at least, `dc:description` as an ontology property with a short description of the vocabulary and `dc:title` with a short name of the vocabulary.

The script automatically adds a `dc:date` key with the generation time as a value.


### 1.2.2. Ontology term blocks

#### 1.2.2.1. Common term entries

These keys are common to all term definitions, although their exact interpretation may be dependent on the terms themselves.

<table>
    <thead>
        <tr>
            <th>Key</th>
            <th>Possible values</th>
            <th>Description</th>
            <th>Required?</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td><code>comment</code></td>
            <td>string</td>
            <td>
                Refers to a longer description of the term. It may include <a href="https://developer.mozilla.org/en-US/docs/Web/Guide/HTML/Content_categories">HTML Flow content elements</a>. The comment will be
                encapsulated into an HTML <code>&lt;div&gt;</code> element and will then
                be displayed verbatim in the HTML version of the vocabulary, and as a
                literal of type <code>rdf:HTML</code> in the
                JSON-LD and Turtle versions.
            </td>
            <td>Either <code>comment</code> or <code>defined_by</code> is required.</td>
        </tr>
        <tr>
            <td><code>defined_by</code></td>
            <td>One or more URLs</td>
            <td>
                Refers to the formal definition(s) of the term. This should always be a full URL, because it is also used in the generated turtle or JSON-LD
                version of the vocabulary.
            </td>
            <td>Either <code>comment</code> or
                <code>defined_by</code> is required.</td>
        </tr>
        <tr>
            <td><code>deprecated</code></td>
            <td>Boolean</td>
            <td>
                The key signals whether term is deprecated or not. Default is <code>false</code>. This property is a leftover from earlier
                version and is overwritten, if present, by the value of <code>status</code>.
            </td>
            <td>No</td>
        </tr>
        <tr>
            <td><code>example</code></td>
            <td>One or more blocks</td>
            <td>
                Blocks with <code>label</code> and <code>json</code> keys providing a (JSON-LD) example with a title. These examples are placed, in the HTML version, to
                the end of the section referring to a term; the examples are ignored in the Turtle and the JSON-LD versions. Care should be taken to use the
                <code>"|"</code> <a href="https://yaml-multiline.info">block style indicator</a> in the YAML file for the examples.
                If the template names a playground or JSON-LD viewer (see <a href="#131-html-templating">HTML Templating</a>), each example is
                followed, in the HTML version, by an &ldquo;Open in JSON-LD Playground&rdquo; button that opens the example in that viewer.
            </td>
            <td>No</td>
        </tr>
        <tr>
            <td><code>id</code></td>
            <td>term string or CURIE</td>
            <td>
                The identifier of the term. If a term string is used, it is considered to be in the namespace of the vocabulary. If a CURIE is used, the term
                is considered to be <em>external</em>: terms that are formally defined in another vocabulary, and are listed only to increase the readability
                of the vocabulary specification.
                <br>External terms, while they appear in the HTML document generated by the tool, do not result in formal RDF statements
                in Turtle or JSON-LD; they only appear as information only items in the generated document.<br> The CURIE prefix must be defined
                in the <code>prefix</code> top level block.
            </td>
            <td>Yes</td>
        </tr>
        <tr>
            <td><code>label</code></td>
            <td>string</td>
            <td>
                Short header label to the term. If missing, the capitalized value of <code>id</code> is used.
            </td>
            <td>No</td>
        </tr>
        <tr>
            <td><code>see_also</code></td>
            <td>One or more blocks</td>
            <td>
                Blocks with <code>label</code> and <code>url</code> keys, providing a human-readable title and a URL, respectively,
                to an external document that can be referred to by the description of the term.
                (These are translated into an <code>rdfs:seeAlso</code> statement in the vocabulary.)
            </td>
            <td>No</td>
        </tr>
        <tr>
            <td><code>status</code></td>
            <td>
                <code>stable</code>, <code >reserved</code>, or <code >deprecated</code>
            </td>
            <td>
                The terms are divided, in the HTML output, into these three sections. <code>stable</code> is the default.
            </td>
            <td>No</td>
        </tr>
        <tr>
            <td><code>type</code></td>
            <td>One or more CURIEs</td>
            <td>
                Refers to RDF types. Note that the tool automatically adds types like <code>rdf:Property</code>, <code >rdfs:Class</code>, etc.;
                this key is to be used for the vocabulary specific types only.
            </td>
            <td>No</td>
        </tr>
        <tr>
            <td><code>html_class</code></td>
            <td>One or more strings</td>
            <td>
                Refers to HTML classes. The value will be set, in the HTML version of the vocabulary, to the <code>class</code> attribute of
                the <code>section</code> element that contains the term description. Can be used for CSS styling or manipulation by Javascript.
            </td>
            <td>No</td>
        </tr>
    </tbody>
</table>


#### 1.2.2.2. Class definitions —`class` block

<table>
    <thead>
        <tr>
            <th>Key</th>
            <th>Possible values</th>
            <th>Description</th>
            <th>Required?</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td><code>upper_union</code></td>
            <td>boolean</td>
            <td>
                If several superclasses are specified then, by default, this means the <em>intersection</em> (or logical <em>conjunction</em>) of the classes.
                If the value is <code>true</code>, the statement refers to the <em>union</em> (or logical <em>disjunction</em>) of the classes.
            </td>
            <td>No</td>
        </tr>
        <tr>
            <td><code>upper_value</code></td>
            <td>One or more terms or CURIEs</td>
            <td>Superclasses.</td>
            <td>No</td>
        </tr>
    </tbody>
</table>

Example:

```yaml
class:
    - id: Class1
      label: An example Class1
      upper_value: [schema:Resource, Class2]
      defined_by: https://example.org/vocabulary-definition#class1
      comment: Something about class1

    - id: Class2
      label: An example Class2
      upper_value: [Class3, Class4]
      defined_by: https://example.org/vocabulary-definition#class2
      comment: Referring to the union of <code>Class3</code> and <code>Class4</code>
      upper_union: true

    - id: Class5
      label: An example Class5
      one_of: [ex:Individual_1, ex:Individual_2, …,ex:Individual_n]
      comment: The class consists of the listed individuals.

    - id: Class6
      label: An example Class6
      comment: just to show how an example can be added to the definition
      example:
        - label: An example usage of Class6
          json: |
            {
              "@context": "https://context-for-class6-example.org",
              "id": "urn:12345",
              "@type": "Class6"
            }
```


#### 1.2.2.3. Property definitions — `property` block

<table>
    <thead>
        <tr>
            <th>Key</th>
            <th>Possible values</th>
            <th>Description</th>
            <th>Required?</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td><code>domain</code></td>
            <td>One or more terms or CURIEs</td>
            <td>
                The RDF domain statements of the property. If several classes are specified, the statement refers to the <em>union</em> (or logical <em>disjunction</em>) of the classes.<br/>
                When generating a JSON-LD <code>@context</code>, the property will appear in the <a href="https://www.w3.org/TR/json-ld/#scoped-contexts">scoped context</a> of each of the classes in the list
                (unless the <code>simplified</code> value is set to <code>true</code> in the <code>json_ld</code> block).
            </td>
            <td>No</td>
        </tr>
        <tr>
            <td><code>range</code></td>
            <td>One or more terms or CURIES or the single <code>URL</code> or <code>localizableString</code> term</td>
            <td>
                The RDF range statements of the property. <br>
                If the <code >URL</code> (alternatively: <code >IRI</code>) term is used, the block
                defines a property that has no explicit range type, but whose objects are expected to be IRI references. The generated vocabularies
                annotate these properties as belonging to the <code >owl:ObjectProperty</code> class, which is the reserved term for properties
                whose objects are not supposed to be literals. A corresponding comment is also generated into the HTML description of the term.<br>
                The single term <code>localizableString</code> is a shorthand for setting the range to the array <code>[xsd:string, rdf:langString, rdf:dirLangString]</code>,
                with the <code>range_union</code> flag set to <code>true</code>. See below for more details.
            </td>
            <td>No</td>
        </tr>
        <tr>
            <td><code>one_of</code>
            <td>One or more terms or CURIEs</td>
            <td>
                The final range includes an (anonymous) class exclusively consisting of the individuals listed in the value.
                It effectively lists the (CURIE) references that the property is supposed to have.
                Note that the generated context file creates strings as values, mapping to the entries
                in the list.
                <br>The entries are required to refer to individuals.
            </td>
            <td>No</td>
        </tr>
        <tr>
            <td><code>open_enumeration</code></td>
            <td>boolean</td>
            <td>
                Only meaningful together with <code>one_of</code>. By default, the values listed in <code>one_of</code> are
                turned into an anonymous class defined via <code>owl:oneOf</code>, i.e., a <em>closed</em> enumeration: the
                property's range consists exclusively of the listed individuals. If <code>open_enumeration</code> is set to
                <code>true</code>, the enumeration is treated as <em>open</em> instead: a fresh, named class is generated
                (named after the property, with a <code>Range</code> suffix, e.g. <code>credentialStatus</code> gets a
                <code>CredentialStatusRange</code> class) and used as the property's range, and the <code>one_of</code>
                values are declared as instances of that class. Values not otherwise declared via an <code>individual</code>
                block are automatically added as individuals of that class; external (CURIE-referenced) values are left
                untouched, consistently with how external terms are handled elsewhere in this tool.
                <br>This setting has no effect on the generated JSON-LD <code>@context</code>: the property is still mapped
                the same way as for a closed enumeration.
            </td>
            <td>No</td>
        </tr>
        <tr>
            <td><code>range_union</code></td>
            <td>boolean</td>
            <td>
                If several range classes are specified then, by default, this means the <em>intersection</em> (or logical <em>conjunction</em>) of the classes.
                If this value is <code>true</code>, the statement refers to the <em>union</em> (or logical <em>disjunction</em>) of the classes.
            </td>
            <td>No</td>
        </tr>
        <tr>
            <td><code>upper_value</code></td>
            <td>One or more terms or CURIEs</td>
            <td>Superproperties.</td>
            <td>No</td>
        </tr>
    </tbody>
</table>

Note that if the range includes the `rdf:langString` or `rdf:dirLangString` datatypes, then the property value is expected to be, possibly, a natural language string. This has the following effects:

- In the case the range also includes another datatype (typically `xsd:string`) then the `range_union` flag must be set to `true` (`xsd:langString` does not "intersect" with any other type).
- Both types are added to the range array, if necessary.
- No type is added in the generated context file so that the JSON-LD handling of language and direction would not be overshadowed by [type coercion](https://www.w3.org/TR/json-ld11#string-internationalization).
- A comment is added to the HTML version of the vocabulary whereby the value is expected to be a natural language text.

Example:

```yaml
property:
    - id: pr1
      label: this is example pr1
      upper_value: oa:hasTarget
      domain: Class1
      range: Class4
      defined_by: https://example.org/vocabulary-definition#pr11
      comment: Something about pr1.

    - id: pr2
      label: this is example pr2
      upper_value: [pr1, pr3]
      domain: Class2
      range: [Class3, Class10]
      defined_by: https://example.org/vocabulary-definition#pr2
      comment: Something about pr2; the range is the union of Class3 and Class10
      range_union: true

    - id: pr3
      label: this is an example pr3
      one_of: [ex:val1, ex:val2, ex:val3]
      comment: Restricting the values to ex:val1, ex:val2, or ex:val3; in JSON-LD using the generated context "val1", "val2", "val3" should be used.

    - id: pr4
      label: this is an example pr4
      one_of: [ex:val4, ex:val5]
      open_enumeration: true
      comment: >
        The range is a fresh Pr4Range class, with ex:val4 and ex:val5 declared as its instances;
        other, unlisted, values are also acceptable.
```

#### 1.2.2.4. Individual definitions —`individual` block

No extra keys are defined for this block. The `type` key is used to define the class which contains this individual

Example:

```yaml
individual:
    - id: ind1
      label: this is an individual belonging to Class1
      type: Class1
      defined_by: https://example.org/vocabulary-definition#ind1
```

#### 1.2.2.5. Datatype definitions — `datatype` block

<table>
    <thead>
        <tr>
            <th>Key</th>
            <th>Possible values</th>
            <th>Description</th>
            <th>Required?</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td><code>one_of</code></td>
            <td>array of strings</td>
            <td>This is a shorthand for a pattern property with the value of <code>"val1|val2|…|valn"</code>, i.e., it restricts the value to a predefined set of strings (without spaces).</td>
            <td>No</td>
        </tr>
        <tr>
            <td><code>pattern</code></td>
            <td>string</td>
            <td>An <a href="https://www.w3.org/TR/xmlschema-2/#regexs">XML Schema regular expression</a>, used to restrict an <code>xsd:string</code> type literal. Note that, while this restriction
            becomes part of the generated vocabulary, not all  RDF/OWL reasoners are capable of processing it.</td>
            <td>No</td>
        </tr>
       <tr>
            <td><code>upper_union</code></td>
            <td>boolean</td>
            <td>
                If several "super" datatypes are specified then, by default, this means the <em>intersection</em> (or logical <em>conjunction</em>) of the datatypes.
                If the value is <code>true</code>, the statement refers to the <em>union</em> (or logical <em>disjunction</em>) of the datatypes.
            </td>
            <td>No</td>
        </tr>
        <tr>
            <td><code>upper_value</code></td>
            <td>One or more terms or CURIEs</td>
            <td>"Super" datatypes that this datatype is derived from. The term `type` can also be used, as an alias to this term</td>
            <td>No</td>
        </tr>
    </tbody>
</table>

Example:

```yaml
datatype:
  - id: dt1
    label: Datatype some usage
    upper_value: xsd:string
    one_of: [One, Two, Three]
    defined_by: https://example.org/vocabulary-definition#dt1
    see_also:
      - label: Goal of the datatype
        url:  https://example.org/further-description.html

  - id: jsonld-number
    label: JSON-LD notion of numbers
    type: [xsd:decimal, xsd:float, xsd:double]
    upper_union: true
    comment: Datatype used by JSON-LD
```

## 1.3. Control for the generated `@context`

The script is also able to generate a [`@context` file](https://www.w3.org/TR/json-ld11/#the-context). There are a number keys that can be added to the vocabulary definition file to control this process.

### 1.3.1. General JSON-LD context data — `json_ld` block

 This level block affects the generated JSON-LD context file.

<table>
    <thead>
        <tr>
            <th>Key</th>
            <th>Possible values</th>
            <th>Description</th>
            <th>Required?</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td><code>alias</code></td>
            <td>Object with key/value pairs; the values must be URLs.</td>
            <td>
                Defines <a href="https://www.w3.org/TR/json-ld11/#aliasing-keywords">keyword aliases</a>. Possible values for keywords
                are: <code>@direction</code>, <code>@graph</code>, <code>@id</code>, <code>@included</code>, <code>@index</code>, <code>@json</code>,
                <code>@language</code>, <code>@list</code>, <code>@nest</code>, <code>@none</code>, <code>@reverse</code>, <code>@set</code>,
                <code>@type</code>, and <code>@value</code>.
            </td>
            <td>No</td>
        </tr>
        <tr>
            <td><code>import</code></td>
            <td>Either a single URL or an array thereof.</td>
            <td>
                Defines references to external <code>@context</code> files that must be
                imported at the beginning of the generated context file. This is done by generating an array in the
                "@context" file, consisting of the array of the URL in this key, followed by the context object
                generated by the tool.
            </td>
            <td>No</td>
        </tr>
        <tr>
            <td><code>protected</code></td>
            <td>boolean</td>
            <td>
                If the value is <code>true</code>, a <code>"@protected" : true</code> key is added to the context, as well as
                all scoped contexts. This makes the context file safer when it is part of several context files referred to in a
                JSON-LD file. Default value is <code>true</code>.
            </td>
            <td>No</td>
        </tr>
        <tr>
            <td><code>set_vocab</code></td>
            <td>boolean</td>
            <td>
                If the value is <code>true</code>, a <code>@vocab</code> key is added to the context, pointing at the
                official URL for the vocabulary. This makes the vocabulary easily extensible in JSON-LD, although possibly
                creating uncontrolled vocabulary terms on the fly, which may lead to security issues. Default value is <code>false</code>.
            </td>
            <td>No</td>
        </tr>
        <tr>
            <td><code>simplified</code></td>
            <td>boolean</td>
            <td>
                If the value is <code>true</code>, <a href="https://www.w3.org/TR/json-ld/#scoped-contexts">scoped contexts</a> of
                classes and <a href="https://www.w3.org/TR/json-ld11/#dfn-property-scoped-context">property scoped context</a>
                are not generated, to make the generated context file simpler. Default value is <code>false</code>.
            </td>
    </tbody>
</table>

Example:

```yaml
json_ld:
    alias:
        "language"  : "@language"
        "direction" : "@direction"
        "id"        : "@id"
    import: "http://example.org/othervoc.jsonld"
    set_vocab: true
```

### 1.3.2 Common term entries for the generated `@context`

<table>
    <thead>
        <tr>
            <th>Key</th>
            <th>Possible values</th>
            <th>Description</th>
            <th>Required?</th>
        </tr>
    </thead>
    <tbody>
       <tr>
            <td><code>context</code></td>
            <td>URLs or the constant <code>vocab</code> or <code>none</code>, or an array thereof</td>
            <td>
                Used to add information on JSON-LD <code >@context</code> file(s) that “mention” the term; the list of URLs refer to the relevant
                <code >@context</code> file. If the value is <code>vocab</code>, and a global <code >@context</code> file is defined in the
                <code>vocab</code> block, that “default” <code>@context</code> is used. If the value of the property is <code>none</code>,
                there is no context file reference for the term and it will not be added to the generated context, if applicable. The default setting is <code >vocab</code> (i.e., unless it is otherwise specified, the default value is used for the term).
            </td>
            <td>No</td>
        </tr>
        <tr>
            <td><code>known_as</code></td>
            <td>term string</td>
            <td>
                A term can be used as an alias to the term's label in JSON-LD. It is used when generating a JSON-LD context file as the name of
                the property in the context file instead of the official label. This means that JSON-LD users, using that context file, must
                refer to this alternative name in their data.
            </td>
            <td>No</td>
        </tr>
    </tbody>
</table>

### 1.3.3 Property definitions entries for the generated `@context`

<table>
    <thead>
        <tr>
            <th>Key</th>
            <th>Possible values</th>
            <th>Description</th>
            <th>Required?</th>
        </tr>
    </thead>
    <tbody>
       <tr>
            <td><code>container</code></td>
            <td><code>set</code>, <code>list</code>, or <code>language</code></td>
            <td>
                If set to one of these values, the entry for the property in the generated JSON-LD <code>@context</code> includes the <code>@container</code>
                keyword, set to <code>@set</code>, <code >@list</code>, or <code>@language</code>, respectively. In all cases a warning message is also included in the generated HTML
                text whereby, when using JSON-LD data with this vocabulary, the value for the property is expected to be an array even if there is only one
                (for the <code>@set</code> and <code >@list</code> cases) or that the property values are supposed to form
                a <a href="https://www.w3.org/TR/json-ld11/#dfn-language-map">language map</a>.
                <br>For the particular case of a <code >list</code> value, the range of the property is set to be an <code>rdf:List</code>.
                <br>The value <code >graph</code> is also accepted for the key, as an alternative to the <code>dataset</code> key.
            </td>
            <td>No</td>
        </tr>
        <tr>
            <td><code>context_null</code></td>
            <td>boolean</td>
            <td>If set to <code>true</code>, the entry for the property in the generated context includes a <code>"@context" : null</code> setting. It clears all inherited context settings.
            <td>No</td>
        </tr>
        <tr>
            <td><code>dataset</code></td>
            <td>boolean</td>
            <td>
                If the value is <code >true</code>, the JSON-LD <code>@container</code>
                is set to the <code >@graph</code> value for the property, signaling that the value refers to a
                <em>dataset</em> (or <em>graph</em>). See the <a href="https://www.w3.org/TR/json-ld/#graph-containers">JSON-LD Specification</a>
                for further details.
            </td>
            <td>No</td>
        </tr>
        <tr>
            <td><code>property_scope</code></td>
            <td>A single CURIE</td>
            <td>
                The general pattern for a property that it appears in the <a href="https://www.w3.org/TR/json-ld/#scoped-contexts">scoped contexts</a> of classes (that either listed in the domain or the scope of the property). Alternatively, it appears at the "top level" of the <code>@context</code> if no such classes are defined.
                <br/>If the <code>property_scope</code> is set to a Class, and other properties are defined <em>for that Class</em>,
                these are combined as a <a href="https://www.w3.org/TR/json-ld11/#dfn-property-scoped-context">property scoped context</a>.
                It adds a second layer of embedded contexts, as it were.
                <br/>
                This key is ignored if the <code>simplified</code> value is set to <code>true</code> in the <code>json_ld</code> block.
            </td>
            <td>No</td>
        </tr>
        <tr>
            <td><code>property_context</code></td>
            <td>Either a single URL or an array thereof.</td>
            <td>
                Addition to the <code>property_scope</code> key behavior: the <a href="https://www.w3.org/TR/json-ld11/#dfn-property-scoped-context">property scoped context</a> may include an reference to an external context. This key may appear with or without a <code>property_scope</code> key; in the latter case the property scope context only refers to an external context.
                <br/>
                This key is ignored if the <code>simplified</code> value is set to <code>true</code> in the <code>json_ld</code> block.
            </td>
        </tr>
        <tr>
            <td><code>range</code></td>
            <td><code>vocab</code></td>
            <td>
                The general <code>range</code> array (see the [property table](#1223-property-definitions--property-block)) may also include the <code>vocab</code> value. That value is
                ignored by the RDFS range definition; however, if a context is created, the type of the property is set via the <code>"@type":"@vocab"</code> statement.
            </td>
            <td>No</td>
        </tr>
        <tr>
            <td><code>scope</code></td>
            <td>One or more terms or CURIEs</td>
            <td>
                When generating a JSON-LD <code>@context</code>, the property will appear in the <a href="https://www.w3.org/TR/json-ld/#scoped-contexts">scoped context</a> of each of the classes in the list.
                This effect is identical, in this respect, to <code>domain</code> setting, but it does not affect the formal RDF vocabularies.
                <br/>This feature is especially important when using external property terms,
                which should not use <code>domain</code> setting to avoid <a href="https://aidanhogan.com/docs/saor_billiontc08.pdf">ontology hijacking</a>.<br/>
                The <code>vocab</code> term should also be used in place of a class reference; the effect is that the term will <em>also</em> appear on the top level
                scope of the <code>@context</code>, and not only in the scoped contexts.
                <br/>
                This key is ignored if the <code>simplified</code> value is set to <code>true</code> in the <code>json_ld</code> block.
            </td>
            <td>No</td>
        </tr>
    </tbody>
</table>

The following vocabulary definition:

```yaml
class:
  - id: A
    comment: Top level class

  - id: B
    # Because context is set to none, it never appears by itself
    comment: Class for the property scoped context.
    context: none

property:
  - id: forA
    comment: the property appears "within" A
    range: URL
    scope: A

  - id: forAtoB
    comment: the property appears "within" A but has a property scoped context
    scope: A
    property_scope: B

  - id: forAtoBwithRef
    comment: the property appears "within" A, has a property scoped context and reference an external one
    scope: A
    property_scope: B
    property_context: https://example.org/1

  - id: forAwithRef
    comment: the property appears "within" A, has a property scoped context and reference an external one
    scope: A
    property_context: https://example.org/2

  - id: forB1
    # it will appear in the property scoped context of forAtoB and forAtoBwithRef
    comment: the property is defined for B
    range: xsd:string
    scope: B

  - id: forB2
    # it will appear in the property scoped context of forAtoB and forAtoBwithRef
    comment: the property is defined for B
    range: URL
    scope: B
```

yields the JSON-LD `@context`

```json
{
    "@context": {
        "A": {
            "@id": "https://example.org#A",
            "@context": {
                "forA": {
                    "@id": "https://example.org#forA",
                    "@type": "@id"
                },
                "forAtoB": {
                    "@id": "https://example.org#forAtoB",
                    "@context": {
                        "forB1": {
                            "@id": "https://example.org#forB1",
                            "@type": "http://www.w3.org/2001/XMLSchema#string"
                        },
                        "forB2": {
                            "@id": "https://example.org#forB2",
                            "@type": "@id"
                        }
                    }
                },
                "forAtoBwithRef": {
                    "@id": "https://example.org#forAtoBwithRef",
                    "@context": ["https://example.org/1",{
                        "forB1": {
                            "@id": "https://example.org#forB1",
                            "@type": "http://www.w3.org/2001/XMLSchema#string"
                        },
                        "forB2": {
                            "@id": "https://example.org#forB2",
                            "@type": "@id"
                        }
                    }]
                },
                "forAwithRef": {
                    "@id": "https://example.org#forAwithRef",
                    "@context": "https://example.org/2"
                 }
            }
        }
    }
}
```

### 1.3.4 Individual definitions entries for the generated `@context`

<table>
    <thead>
        <tr>
            <th>Key</th>
            <th>Possible values</th>
            <th>Description</th>
            <th>Required?</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td><code>scope</code></td>
            <td>One or more terms or CURIEs, referring to Properties</td>
            <td>
                When generating a JSON-LD <code>@context</code>, the individual will appear in the <a href="https://www.w3.org/TR/json-ld/#scoped-contexts">scoped context</a> of each of the properties in the list.
                <br/>
                The <code>vocab</code> term can also be used in place of a class reference; the effect is that the term will <em>also</em> appear on the top level
                scope of the <code>@context</code>, and not only in the scoped contexts.
            </td>
            <td>No</td>
        </tr>
    </tbody>
</table>


## 1.4 Mermaid diagrams

### 1.4.1 General Mermaid data — the `mermaid` block

<table>
    <thead>
        <tr>
            <th>Key</th>
            <th>Possible values</th>
            <th>Description</th>
            <th>Required?</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td><code>direction</code></td>
            <td>string</td>
            <td>
                Sets the <a href="https://mermaid.ai/open-source/syntax/classDiagram.html#setting-the-direction-of-the-diagram">direction</a> of the class diagram. Possible values are
                <code>TB</code>, <code>LR</code>, <code>TB</code>, <code>BT</code>, for right-to-left, left-to-right, top-to-bottom, and
                bottom-to-top, respectively. Default is <code>TB</code>.
            </td>
            <td>No</td>
        </tr>
        <tr>
            <td><code>theme</code></td>
            <td>string</td>
            <td>
                Sets the <a href="https://mermaid.ai/open-source/syntax/classDiagram.html#default-theme-look-and-layout-v12-0-0">theme</a> of the class diagram. Possible values are
                <code>redux-color</code>, <code>redux-dark-color</code>, <code>redux</code>, <code>reux-dark</code>, <code>default</code>, <code>neutral</code>, <code>dark</code>, <code>forest</code>, <code>neo</code>, or <code>neo-dark</code>. Default is <code>redux</code>.
            </td>
            <td>No</td>
        </tr>
        <tr>
            <td><code>look</code></td>
            <td>string</td>
            <td>
                Sets the <a href="https://mermaid.ai/open-source/syntax/classDiagram.html#default-theme-look-and-layout-v12-0-0">look</a> of the class diagram. Possible values are
                <code>classic</code>, <code>handDrawn</code>, or <code>neo</code>. Default is <code>neo</code>.
            </td>
            <td>No</td>
        </tr>
        <tr>
            <td><code>layout</code></td>
            <td>string</td>
            <td>
                 Sets the <a href="https://mermaid.ai/open-source/syntax/classDiagram.html#default-theme-look-and-layout-v12-0-0">layout</a> of the class diagram. Possible values are
                <code>elk</code> or <code>dagree</code>. Default is <code>dagree</code>.
            </td>
            <td>No</td>
        </tr>
       <tr>
            <td><code>extras</code></td>
            <td>string or array of strings</td>
            <td>
                Mermaid class statements (one per string) to be added to the end of the generated
                class diagram.
            </td>
            <td>No</td>
        </tr>
        <tr>
            <td><code>accTitle</code></td>
            <td>string</td>
            <td>
                Add an <a href="https://mermaid.js.org/config/accessibility.html#accessible-title">accessible title</a> to the diagram. Default is to reuse the ontology title, if available.
            </td>
            <td>No</td>
        </tr>
        <tr>
            <td><code>accDescr</code></td>
            <td>string</td>
            <td>
                Add an <a href="https://mermaid.js.org/config/accessibility.html#accessible-description">accessible description</a> to the diagram. Default is to reuse the ontology description
                combined with the <code>seeAlso</code> ontology property, if available.
            </td>
            <td>No</td>
        </tr>
    </tbody>
</table>

Note that the final look of the diagram depends on the converter from the mermaid statements to,
e.g., SVG. In other words, the effects of the theme, look, and layout statements maybe different
from one converter to the other.
For example, converters may not interpret all the themes listed above.

### 1.4.2 Class/property/individual term entries for the generated mermaid diagram

<table>
    <thead>
        <tr>
            <th>Key</th>
            <th>Possible values</th>
            <th>Description</th>
            <th>Required?</th>
        </tr>
    </thead>
    <tbody>
       <tr>
            <td><code>mermaid</code></td>
            <td>boolean</td>
            <td>
                If set to <code>false</code>, the mermaid class box, and all relations involving the term, will be be ignored when generating the diagram.
                Default value is <code>false</code> if the <code>deprecated</code> key is set for the term, otherwise <code>true</code>.
            </td>
            <td>No</td>
        </tr>
    </tbody>
</table>

### 1.4.2 Templating the mermaid diagram

Although the general settings, mainly the extra statements, may cover most of the needs, complex
vocabulary diagrams may need more control.

The built-in template of a generated mermaid file is as follows:

```
%%{
     init: {
        "theme" : "<<THEME>>",
        "layout" : "<<LAYOUT>>",
        "look" : "<<LOOK>>",
        "class": {
            "hideEmptyMembersBox": true
        }
    }
}%%
classDiagram
    direction <<DIRECTION>>
<<VOCAB>>>
```

The `<<VOCAB>>>` string is replaced by the generated mermaid statements, and the other template strings are replaced by the values for theme, layout, look, and directions, respectively. The extra statements
are added to the end of the generated statements.

## 1.5 Formatting the output files

Some efforts are made to make the output files (HTML, JSON-LD, Turtle, YAML-LD, or Mermaid) properly formatted to make them readable. A subset of the [`editorconfig`](https://spec.editorconfig.org) facilities are also taken into account. Namely, if an `.editorconfig` file is found, the following supported pairs are used (with the default values in parenthesis):

- `indent_style` (`space`)
- `insert_final_newline` (`false`)
- `indent_size` (2)
- `max_line_length` (0)
- `end_of_line` (`lf`)

See the [`.editorconfig`](https://spec.editorconfig.org/#supported-pairs) for further details.

As a further measure for readability, the generated context file is JCS canonicalized before pretty printing. This makes it easier to compare subsequent versions of the context file, if necessary.

## 1.6. Formatting the HTML output

### 1.6.1. HTML templating

The generation of the HTML output requires an HTML Template file. This can either be a complete HTML file or an HTML fragment (within a `<section>` or  `<div>`). The template should contain some specific HTML elements with predefined identifier values (i.e., `id` attribute values); the yml2vocab fills the respective content within those HTML elements. Each term is put into its own section, with the terms' `id` value serving both as the section header and its element identifiers. The content of the section is an HTML definition list with a human readable version of the vocabulary term data.

The required `id` values, and the containing elements, are as follows:

| `id` value                          | Corresponding element | Generated content                                                                           |
| :---------------------------------- | --------------------- | :------------------------------------------------------------------------------------------ |
| `ontology_title`                    | any textual           | The title/name of the vocabulary (see the `ontology` block)                                 |
| `description`                       | any textual           | The description of the vocabulary (see the `ontology` block)                                |
| `see_also`                          | any textual           | External reference for the vocabulary (see the `ontology` block)                            |
| `alt-turtle`                        | `<a>`                 | Add a reference to the Turtle version of the vocabulary as an `href` attribute value        |
| `alt-jsonld`                        | `<a>`                 | Add a reference to the JSON-LD version of the vocabulary as an `href` attribute value       |
| `alt-yamlld`                        | `<a>`                 | Add a reference to the YAML-LD version of the vocabulary as an `href` attribute value       |
| `alt-context`                       | `<a>`                 | Add a reference to the JSON-LD Context file for the vocabulary as an `href` attribute value |
| `time`                              | any textual           | Date of the vocabulary generation                                                           |
| `namespaces`                        | `<dl>`                | List of namespaces used by the vocabulary                                                   |
| `contexts`                          | `<ul>`                | List of context files where the vocabulary terms appear                                     |
| `term_definitions`                  | `<section>`           | Section for the fully defined vocabulary terms                                              |
| `class_definitions`                 | `<section>`           | Subsection for the fully defined classes                                                    |
| `property_definitions`              | `<section>`           | Subsection for the fully defined properties                                                 |
| `datatype_definitions`              | `<section>`           | Subsection for the fully defined datatypes                                                  |
| `individual_definitions`            | `<section>`           | Subsection for the fully defined individuals                                                |
| `reserved_term_definitions`         | `<section>`           | Section for the reserved vocabulary terms                                                   |
| `reserved_class_definitions`        | `<section>`           | Subsection for the reserved classes                                                         |
| `reserved_property_definitions`     | `<section>`           | Subsection for the reserved properties                                                      |
| `reserved_datatype_definitions`     | `<section>`           | Subsection for the reserved datatypes                                                       |
| `reserved_individual_definitions`   | `<section>`           | Subsection for the reserved individuals                                                     |
| `deprecated_term_definitions`       | `<section>`           | Section for the deprecated vocabulary terms                                                 |
| `deprecated_class_definitions`      | `<section>`           | Subsection for the deprecated classes                                                       |
| `deprecated_property_definitions`   | `<section>`           | Subsection for the deprecated properties                                                    |
| `deprecated_datatype_definitions`   | `<section>`           | Subsection for the deprecated datatypes                                                     |
| `deprecated_individual_definitions` | `<section>`           | Subsection for the deprecated individuals                                                   |

If an element is missing, the content is ignored by the script.

The template may contain CSS to provide a proper presentation in HTML; please look at the example template for a suitable CSS for the classes generated by the script.

The `reserved` and `deprecated` section are filled with terms that have been labelled as `reserved`, resp. `deprecated`, using the `status` key in the term's defining block. If no `reserved` or `deprecated` entries are defined, the respective sections will be removed from the resulting HTML. Similarly, if no alternate context files are specified, the `<ul id=contexts>` entry is removed.

### 1.6.2 Output control via `<meta>`

Further control over the HTML output is provided via `meta` elements in the header, whose name carry a `y2v:` prefix. These elements configure the generation, and are removed from the generated document. If a setting is missing, the corresponding feature is off.

The following `meta` entries are defined:


| `meta` name              | Value              | Effect                                                                              |
| :----------------------- | :----------------- | :---------------------------------------------------------------------------------- |
| `y2v:group-individuals`  | `true`             | Gathers the individuals into a subsection per type, instead of listing them consecutively |
| `y2v:jsonld-playground`  | URL template       | Adds a button next to each example, referring to a playground or viewer at that URL |

#### 1.6.2.1 Grouping individuals

The `y2v:group-individuals` setting introduces, within the sections on individuals, a subsection per type (or per combination of types), listing the individuals that refer to it:

```html
<meta name="y2v:group-individuals" content="true"/>
```

Only the value `true` switches the grouping on; without the element the individuals follow one another, as all other terms do. The links to the individuals of a class, shown in the class sections, are generated either way.


#### 1.6.2.2 Control of a JSON-LD playground reference for examples

With `y2v:jsonld-playground` the `content` value is the URL of a playground or JSON-LD viewer, in which `{jsonld}` is replaced by the URL encoded example (see the `example` key).
As an example, to use the [JSON-LD Playground](https://json-ld.org/playground), the `meta` element may be:

```html
<meta name="y2v:jsonld-playground" content="https://json-ld.org/playground#json-ld={jsonld}&amp;startTab=tab-expand"/>
```

As another example, to use [SoWasm](https://perso.liris.cnrs.fr/pierre-antoine.champin/2023/sowasm/) with an immediate display of the Turtle version of the example, the `meta` element may be:

```html
<meta name="y2v:jsonld-playground" content="https://perso.liris.cnrs.fr/pierre-antoine.champin/2023/sowasm/?input={jsonld}&amp;oformat=text%2Fturtle&amp;webDocLoader="/>
```

Whichever viewer is used, the button text always reads “Open in JSON-LD Playground”. The script only generates the markup for the button; placing it is up to the template's CSS, see [Styling the JSON-LD Playground button](#1311-styling-the-json-ld-playground-button) below.

##### 1.6.2.2.1 Styling the JSON-LD playground button

The script generates the markup for the “Open in JSON-LD Playground” button, but not its presentation. Each example is wrapped as follows:

```html
<div class="example-with-playground">
  <pre class="example prettyprint language-json" title="…">…</pre>
  <a href="…" target="_blank" rel="noopener noreferrer" class="jsonld-playground-button">Open in JSON-LD Playground</a>
</div>
```

Left unstyled, the link simply trails the example block. The [example template](https://github.com/w3c/yml2vocab/tree/main/example/template.html) carries a rule set that positions the button to the right upper corner of the example, instead. The vocabulary authors are advised to copy something like it into their own template:

```css
.example-with-playground {
  position: relative;          /* the positioning context for the button */
}

a.jsonld-playground-button {
  position: absolute;          /* …so these offsets are relative to the example */
  top: 0.4em;
  right: 0.4em;
  z-index: 1;                  /* stays above the example's own decoration */
  padding: 0.3em 0.7em;
  font-size: 0.8em;
  font-weight: bold;
  color: #fff;
  background-color: #005a9c;
  border-radius: 4px;
  text-decoration: none;
}

a.jsonld-playground-button:hover {
  background-color: #00457a;
}
```

The colors, the sizes, and the radius of the corner may be adapted to the surrounding style.

If using [`respec`](https://respec.org) for the template, bear in mind that respec decorates `pre.example` with a title bar of its own, so the offsets may need some adjustment if the template styles its examples differently.

# 2. Installation and use

The script has been written in TypeScript (version 5.0.2 and beyond) running on top of [`node.js`](https://nodejs.org) (version 21 and beyond) or  [`deno`](http://deno.land) (version 2.1 and beyond).

Beyond the YAML file itself, the script relies on an HTML template file, i.e., a skeleton file in HTML that is completed by the vocabulary entries. The [example template file on GitHub](https://github.com/w3c/yml2vocab/tree/main/example/template.html) provides a good starting point for a template that also makes use of [respec](https://respec.org). The script relies on the existing `id` values and section structures to be modified/extended by the script. Unused subsections (e.g., when there are no deprecated classes) are removed from the final HTML file.

## 2.1. Running the script on a command line

### 2.1.1. NPM + node.js

The script can be used as a standard npm module via:

```sh
npm install yml2vocab
```

The npm installation installs the `node_modules/.bin/yml2vocab` script. The script can be used as:

```sh
yml2vocab [-v vocab_file_name] [-t template_file_name] [-c] [-y] [-m]
```

### 2.1.2. Deno

If `deno` is installed globally, one can also run the script directly (without any further installation) from the code by

```sh
deno run -A /a/b/c/main.ts [-v vocab_fname] [-t template_fname] [-c] [-y] [-m]
```

on the top level. To make it simpler, a binary, compiled version of the program can be generated by

```sh
deno compile --allow-read --allow-write --allow-env main.ts
```

which results in an executable file, called `yml2vocab` that can be stored anywhere in the user's `$PATH`.

The program can also run without installing the package locally from JSR. Just do a:

```sh
deno run -A jsr:@iherman/yml2vocab/cli [-v vocab_file_name] [-t template_file_name] [-c] [-y] [-m]
```

### 2.1.3. Command line argument

The script generates the `vocab_file_name.ttl`, `vocab_file_name.jsonld`, and `vocab_file_name.html` files for the Turtle, JSON-LD, and HTML versions, respectively. The script relies on the `vocab_file_name.yml` file for the vocabulary specification in YAML and a `template_file_name` file for a template file. The defaults are `vocabulary` and `template.html`, respectively.

If the `-y` flat is set, the additional `vocab_file_name.yamlld` file for a YAML-LD version is also generated.

If the `-c` flag is set, the additional `vocab_file_name.context.jsonld` is also generated, containing a JSON-LD file that can be used as a separate `@context` reference in a JSON-LD file. Note that this JSON-LD file does not necessarily use all the sophistication that JSON-LD [defines](https://www.w3.org/TR/json-ld11/#the-context) for `@context`; these may have to be added manually.

If the `-m` flag is also set, the additional `vocab_file_name.mmd` file for a Mermaid diagram is also generated.


## 2.2. Running from a Javascript/TypeScript program

### 2.2.1. Usage with node.js

The simplest way of using the module from Javascript is:

```js
const yml2vocab = require('yml2vocab');
async function main() {
    await yml2vocab.generateVocabularyFiles("vocabulary","template.html",false);
}
main();
```

This reads (asynchronously) the YAML and template files and stores the generated vocabulary representations (see the command line interface for details) in the directory alongside the YAML file. By setting the last argument to `true` a `@context` is also generated.

The somewhat lower level  `yml2vocab.VocabGeneration` class can also be used:

```js
const yml2vocab = require('yml2vocab');
// YAML content is text form, before parsing
const vocabGeneration = new yml2vocab.VocabGeneration(yml_content);
// returns the turtle content as a string
const turtle: string  = vocabGeneration.getTurtle();
// returns the JSON-LD content as a string
const jsonld: string  = vocabGeneration.getJSONLD();
// returns the YAML-LD content as a string
const yamlld: string  = vocabGeneration.getYAMLLD();
// returns the HTML content as a string
// The third argument specifies (as a boolean) whether a context file is also generated
// (if yes, some extra explanatory notes may appear in the HTML output)
const html: string    = vocabGeneration.getHTML(template_file_content, basename_for_files, context_generated);
// returns the minimal @context file for the vocabulary
const context: string = vocabGeneration.getContext();
// returns a simple Mermaid diagram
// The argument is the content of the template. Can be the empty string to use the default.
const mermaid: string = vocabGeneration.getMermaid(template)
```

Running TypeScript instead of Javascript is similar, except that the `require` must be replaced by:

```js
import yml2vocab from 'yml2vocab';
```

There is no need to install any extra typing, it is included in the package. The interfaces are simply using strings, no extra TypeScript type definitions have been added.

#### 2.2.1.1. Usage with deno

The package is also available on JSR `@iherman/yml2vocab`. All previous examples are valid for deno, except for the import statements which should be:

```js
import yml2vocab from 'jsr:@iherman/yml2vocab'
```

Note that deno can also import npm packages if explicitly named, so the following import statement is also valid:

```js
import yml2vocab from 'npm:yml2vocab'
```

No prior installation step is necessary.

# 3. Cloning the repository

The [repository](https://github.com/yml2vocab) may also be cloned.

## 3.1. Content of the directory

- `Readme.md`: this file.
- `package.json`: configuration file for `npm`.
- `deno.jsonc`: configuration file for `deno`
- `example`: a folder with examples for vocabulary definition files and the generated RDF vocabulary files.
- `lib` directory: the TypeScript modules for the script.
- `dist` directory: the Javascript distribution files (compiled from the TypeScript sources using `tsc` in `node.js`)
- `main.ts`: the TypeScript entry point to the script as a command line tool
- `index.ts`: the top level type interface, to be used if the files are used by an external script.
- `docs` directory: documentation of the package as generated by Typedoc

The following files and directories are generated/modified by either the script or `npm`; better not to touch these directly:

- `package-lock.json`: used by `npm` as an internal file for the packages.
- `node_modules` directory: the various Javascript libraries used by the script. This directory should _not_ be uploaded to GitHub, it is strictly for the local activation of the script.
- `deno.lock`: used by `deno` to manage imported packages using its own mechanism (bypassing `node_modules`).

# 4. Acknowledgement

I got inspired by the structure and Ruby script created by my late colleague and friend Gregg Kellogg for version 1 of the Credentials Vocabulary. The vocabulary definition itself was using CSV. The CSV definitions have been changed to YAML, the script itself has been re-written in TypeScript, and developed further since by adding new features based on practical usage.

Many features are the result of further discussions and submitted code with [Many Sporny](https://github.com/msporny), [Benjamin Young](https://github.com/BigBlueHat), [Pierre-Antoine Champin](https://github.com/pchampin), [Dave Longley](https://github.com/dlongley), and [Ronald Koenig](https://github.com/rkxx).

I dedicate this script to the memory of Gregg Kellogg. R.I.P.

---

- [@iherman](https://github.com/iherman). Comments can also be sent to ivan@w3.org.









