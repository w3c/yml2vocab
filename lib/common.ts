// deno-lint-ignore-file no-explicit-any
/**
 * Common types, variables, and utilities.
 *
 * @packageDocumentation
 */

/**
 * List of datatypes that are formally defined in the RDF World beyond the
 * list of XSD datatypes.
 */
export const EXTRA_DATATYPES: string[] = [
    "rdf:JSON",
    "rdf:HTML",
    "rdf:XMLLiteral",
    "rdf:PlainLiteral",
    "rdf:langString",
]

const DEFAULT_ALIASES: Record<string, string> = {
    // "id": "@id",
    // "type": "@type"
}

/**
 * Characterization of a class/property/individual on whether it is stable or not.
 */
export enum Status {
    stable     = "stable",
    reserved   = "reserved",
    deprecated = "deprecated",
}

/**
 * Simple counter to track how many terms are defined as `stable`, `reserved`, or `deprecated`.
 * This information is used in the HTML generation to decide whether the relevant section(s) in the template
 * should be removed (because it is empty), or not.
 */
export class StatusCounter {
    private stableNum     = 0;
    private reservedNum   = 0;
    private deprecatedNum = 0;

    /**
     * Increase the relevant counter.
     *
     * @param status
     */
    add(status: Status): void {
        switch (status) {
            case Status.stable: {
                this.stableNum++;
                return;
            }
            case Status.reserved: {
                this.reservedNum++;
                return;
            }
            case Status.deprecated: {
                this.deprecatedNum++;
                return;
            }
        }
    }

    /**
     * Return the relevant counter value.
     * @param status
     */
    counter(status: Status): number {
        switch (status) {
            case Status.stable: return this.stableNum;
            case Status.reserved: return this.reservedNum;
            case Status.deprecated: return this.deprecatedNum;
            default: throw new Error(`Unknown term status: ${status}`);
        }
    }
}

/**
 * Flags/features controlling the generated JSON-LD and JSON-LD context
 */
export interface JSON_LD {
    alias      ?: Record<string,string>;
    import     ?: string | string[];
    set_vocab  ?: boolean;
    protected  ?: boolean;
    simplified ?: boolean;
}

/**
 * Possible directions for mermaid diagrams
 */
export type M_DIRECTION = "RL" | "LR" | "TB" | "BT";

/**
 * Possible themes for mermaid diagrams
 */
export type M_THEME     = "redux-color" | "redux-dark-color" | "redux" | "redux-dark" | "default" | "neutral" | "dark" | "forest" | "neo" | "neo-dark";

/**
 * Possible looks for mermaid diagrams
 */
export type M_LOOK      = "classic" | "handDrawn" | "neo";

/**
 * Possible layouts for mermaid diagrams
 */
export type M_LAYOUT    = "elk" | "dagree";

/** Default value for Mermaid diagram direction */
export const DEFAULT_M_DIRECTION = "TB";
/** Default value for Mermaid diagram theme
 *
 */
export const DEFAULT_M_THEME     = "redux";

/** Default value for Mermaid diagram look */
export const DEFAULT_M_LOOK      = "neo";

/** Default value for Mermaid diagram layout */
export const DEFAULT_M_LAYOUT    = "dagree";

export interface MERMAID {
    direction ?: M_DIRECTION;
    theme     ?: M_THEME;
    look      ?: M_LOOK;
    layout    ?: M_LAYOUT;
    extras    ?: string | string[];
    accTitle  ?: string;
    accDescr  ?: string;
}


/**
 * Context references. Lists, for a context, the terms that are listed in them.
 * Used when generating the list of terms used by a context in, e.g., the HTML output.
 * Terms in the values are identified by their CURIE (i.e., the namespace is also included)
 */
export interface Contexts {
    [ctx: string]: RDFTerm[];
}

/**
 * Placeholder for some global data. This class has only one instance ({@link global}); see its
 * documentation for the meaning of the different fields.
 */
export interface GlobalData {
    /** Vocabulary prefix for the vocabulary being handled. */
    vocab_prefix: string;

    /** Vocabulary URL for the vocabulary being handled. */
    vocab_url: string;

    /** Default context URL for the vocabulary being handled. */
    vocab_context?: string;

    /**
     * Counter for the terms with various status values.
     * Some serializers (e.g. HTML) may optimize/improve the final
     * output if one of the categories have no entries whatsoever.
     */
    status_counter: StatusCounter;

    /**
     * Inverted info for contexts: for each context the list of relevant terms are listed.
     */
    context_mentions: Contexts;

    /**
     * List of "real" curies that occur in the vocabulary as terms. These are, usually,
     * external terms but, in theory, may also be bona fide terms defined as part of this
     * vocabulary.
     *
     * Used to set the right 'id' values for cross-references in the generated HTML file
     */
    real_curies: string[];

    /**
     * JSON-LD keyword aliases, to be added to the JSON-LD context file on the user's request
     */
    aliases: Record<string, string>;

    /**
     * Imported context files, to be added to the JSON-LD context file on the user's request
     */
    import: string[];

    /**
     * A flag for the context generation, whether the vocabulary's URL should be set as a fallback
     * value in the context using "@vocab".
     */
    set_vocab?: boolean;

    /**
     * Whether the "@protected" keyword should be added to the context (and scoped contexts)
     */
    protected?: boolean;

    /**
     * Whether the generated context should be simplified
     */
    ctx_simplified: boolean;

    /**
     * Mermaid specific data: direction
     */
    direction?: M_DIRECTION;

    /**
     * Mermaid specific data: theme
     */
    theme?: M_THEME;

    /**
     * Mermaid specific data: look
     */
    look?: M_LOOK;

    /**
     * Mermaid specific data: layout
     */
    layout?: M_LAYOUT;

    /**
     * Mermaid specific data: extra mermaid statements to be added to the generated ones
     */
    extras?: string[];

    /**
     * Mermaid specific data: accessibility title
     */
    accTitle: string;

    /**
     * Mermaid specific data: accessibility title
     */
    accDescr: string;
}

/**
 * As it name says: some global data that are needed by some of the media type specific modules.
 */
export const global: GlobalData = {
    vocab_prefix     : "",
    vocab_url        : "",
    vocab_context    : "",
    status_counter   : new StatusCounter(),
    context_mentions : {} as Contexts,
    real_curies      : [],
    aliases          : DEFAULT_ALIASES,
    import           : [],
    ctx_simplified   : false,
    direction        : DEFAULT_M_DIRECTION,
    theme            : DEFAULT_M_THEME,
    look             : DEFAULT_M_LOOK,
    layout           : DEFAULT_M_LAYOUT,
    extras           : [],
    accTitle         : "",
    accDescr         : "",
}

/**
 * Generic structure for a hyperlink
 */
export interface Link {
    label : string;
    url   : string;
}

/**
 * Common structure for an example that can be added to the code and shown in the HTML version of the data.
 */
export interface Example {
    label ?: string;
    json   : string;
}

/**
 * Enumeration for possible container values
 */

export enum Container {
    list     = "list",
    set      = "set",
    graph    = "graph",
    language = "language"
}


/**
 * Superset of all YAML entries, expressed in TS. Look at the Readme.md file for what they are meant for.
 *
 * Instances of the classes are converted into the internal classes (e.g., {@link RDFClass},
 * {@link RDFProperty}, etc.) in the `convert` module.
 */
export interface RawVocabEntry {
    id                : string;
    property         ?: string;
    value            ?: string;
    label             : string;
    type             ?: string[];
    upper_value      ?: string[];
    upper_union      ?: boolean;
    domain           ?: string[];
    scope            ?: string[];
    property_scope   ?: string;
    property_context ?: string[];
    context_null     ?: boolean;
    range            ?: string[];
    range_union      ?: boolean;
    deprecated       ?: boolean;
    status           ?: Status;
    external         ?: boolean;
    defined_by       ?: string[];
    comment          ?: string;
    see_also         ?: Link[];
    known_as         ?: string;
    example          ?: Example[];
    dataset          ?: boolean;
    container        ?: Container;
    context          ?: string[];
    simplified       ?: boolean;
    one_of           ?: string[];
    open_enumeration ?: boolean;
    pattern          ?: string;
    html_class       ?: string[];
    mermaid          ?: boolean;
 }

/**
 * This is the structure of the YAML file itself. Note that only vocab and ontology are required, everything else is optional
 */
export interface RawVocab {
    vocab       : RawVocabEntry[];
    prefix     ?: RawVocabEntry[];
    ontology    : RawVocabEntry[];
    class      ?: RawVocabEntry[];
    property   ?: RawVocabEntry[];
    individual ?: RawVocabEntry[];
    datatype   ?: RawVocabEntry[];
    json_ld    ?: JSON_LD;
    mermaid    ?: MERMAID;
}

/**
 * Type needed for the JSON Schema validation interface.
 *
 * One of the two values are null, depending on the validation result. (That is how Ajv works…)
 */
export interface ValidationResults {
    /**
     * The YAML content converted into a JSON object; ready to be converted further.
     * If the content is valid, the error array is empty. Otherwise, the vocab field is null, and
     * the validation error(s) are returned.
     */
    vocab : RawVocab | null;
    error : ValidationError[];
}

/**
 * This is a shortened version of the full exodus error message (the schema is very simple,
 * the generic exodus error message is way too complex for our use)
 */
export interface ValidationError {
    message ?: string;
    params  ?: any;
    data    ?: any;
}

/* ************************************* Internal representation ***********************************/

/**
 * URL schemes; curies may be false when using these prefixes; they are, in fact, full URLs.
 */
export const bona_fide_urls = [
    "http:", "https:", "mailto:", "urn:", "doi:",
    "ftp:", "did:", "tel:", "geo:", "cid:", "mid:", "news:", "nfs:", "tag:"
];

/**
 * Prefixes that are not defined in the vocabulary but frequently used, and are considered
 * as "part of the RDF world". They are listed as prefixes vocabulary, but their terms
 * are not displayed with a URL.
 */
export const bona_fide_prefixes = ["rdf", "rdfs", "owl", "xsd", "dc", "dcterms", "jsonld"];

/**
 * Type of the term: class, property, individual, datatype, but also some transient, internal types
 * that categorize terms
 */
export enum TermType {
    class       = "class",
    property    = "property",
    individual  = "individual",
    datatype    = "datatype",

    /**
     * This is a "core" term, i.e., terms in RDF, xsd, rdfs, etc.
     * Their full URL-s are unused, because they are well-known.
     */
    core        = "core",

    /*
    * This is a term that is not defined in the vocabulary, but used in the context of a vocabulary item
    * description. The URL should be displayed whenever appropriate.
    *
    * This is often a transient term: it is created during the conversion process because it appears
    * as a reference (supertype, domain, range, etc.) but gets its final category only later in the process.
    */
    unknown     = "unknown",

    /**
     * This is not a real term, but just a URL that has been used as a term
     * (e.g., in the domain or range of a property).
     * See also {@link bona_fide_urls}.
     */
    fullUrl     = "fullUrl",
}

/**
 * Top level class for an RDF term in general. Pretty much self-explanatory...
 */
export interface RDFTerm {
    /** The _name_ of the term, without the namespace prefix. */
    id          : string;
    /** The namespace prefix; usually the same as the vocabulary prefix, but not always (e.g., external terms). */
    prefix      : string;
    /** The ID used in the HTML listing. It is, usually, the same as the id, except for an external term */
    html_id     : string;
    /** A class used for the subsection of a specific term in the HTML version */
    html_class  : string[];
    /** The curie of the term. Used this way, for example, in turtle */
    curie       : string;
    /** The full URL of the term */
    url         : string;
    /** The exact term type; used in the categorization of the terms */
    term_type   : TermType;
    /** The types provided by the YAML file _and_ the generated types by the conversion (e.g., `rdf:Property`). */
    type        : RDFTerm[];
    /** The types provided by the YAML file */
    user_type  ?: RDFTerm[];
    label       : string;
    comment    ?: string;
    defined_by ?: string[];
    see_also   ?: Link[];
    /** This field is, in fact, potentially deprecated, because the status has taken over. Kept for backward compatibility. */
    deprecated ?: boolean;
    /** Alternative label to be used, e.g., in a context file. Rarely used. */
    known_as   ?: string;
    status     ?: Status;
    /** Whether this term is really part of the vocabulary, or is defined externally. */
    external   ?: boolean;
    example    ?: Example[];
    context     : string[];

    /** This is to simplify the text conversion of the terms to strings; it usually refers to the curie */
    toString    : () => string;
}

/**
 * Extra information necessary for a class: its superclasses.
 * The cross-references for domains and ranges are calculated at conversion time.
 * None is required.
 */
export interface RDFClass extends RDFTerm {
    subClassOf            : RDFClass[];
    subClasses            : RDFClass[];
    upper_union           : boolean;
    one_of                : RDFIndividual[];
    range_of              : RDFProperty[];
    domain_of             : RDFProperty[];
    included_in_domain_of : RDFProperty[];
    includes_range_of     : RDFProperty[];
    mermaid               : boolean;       // Whether the property should appear in the generated mermaid diagram
}

/**
 * Extra information necessary for a property: its super-properties, range, and domain.
 * None of these are required.
 */
export interface RDFProperty extends RDFTerm {
    subPropertyOf    : RDFProperty[];
    domain           : RDFClass[];
    scope            : RDFClass[];
    property_scope  ?: RDFClass;
    property_context : string[];
    context_null     : boolean;
    top_scope        : boolean;
    range            : RDFTerm[];  // Can be a class or a datatype and, even, an unknown term
    range_union      : boolean;
    one_of           : RDFIndividual[];
    open_enumeration : boolean; // Whether the one_of values are a closed or open enumeration
    dataset          : boolean;
    container        : Container | undefined;
    type_vocab       : boolean;    // Whether, in the generated context, the type of the term should be @vocab
    strongURL        : boolean;    // Whether the property object should be required to be a real URL
    langString       : boolean;    // Whether the property gets the artificial range type langString
    mermaid          : boolean;    // Whether the property should appear in the generated mermaid diagram
}

/**
 * Extra information is necessary for a property
 */
export interface RDFIndividual extends RDFTerm {
    scope           : RDFProperty[];
    top_scope       : boolean;
    mermaid         : boolean
}

/**
 * Extra optional information is the superclass (ie, the datatypes that was used to derive this one).
 * The cross-references for domains and ranges are calculated.
 */
export interface RDFDatatype extends RDFTerm {
    subClassOf        : RDFDatatype[];
    upper_union       : boolean;
    one_of            : string[];
    pattern           : string;
    range_of          : RDFProperty[];
    includes_range_of : RDFProperty[];
}

/**
 * Information for a prefix (to be used either as a prefix in Turtle or in the context of a JSON-LD).
 */
export interface RDFPrefix {
    prefix : string;
    url    : string;
}

/**
 * Information for the ontology properties, i.e., properties that are defined on the top level.
 *
 * The third value (url) indicates whether the property is a URL value. For values extracted from the YAML file
 * this is decided by checking whether the string can be considered to be a valid URL or not.
 */
export interface OntologyProperty {
    property : string;
    value    : string;
    url      : boolean;
}

/**
 * Representation of a full vocabulary: it consists of prefixes, top level (ontology) properties, classes, properties and,
 * possibly, datatypes and individuals…
 */
export interface Vocab {
    prefixes            : RDFPrefix[];
    ontology_properties : OntologyProperty[];
    classes             : RDFClass[];
    properties          : RDFProperty[];
    individuals         : RDFIndividual[];
    datatypes           : RDFDatatype[];
}

/**
 * These prefixes are added no matter what; they are not vocabulary specific,
 * but likely to be used in the vocabulary. Excesses are filtered out at the end...
 *
 * @internal
 */
export const defaultPrefixes: RDFPrefix[] = [
    {
        prefix: "dc",
        url: "http://purl.org/dc/terms/",
    },
    {
        prefix: "dcterms",
        url: "http://purl.org/dc/terms/",
    },
    {
        prefix: "owl",
        url: "http://www.w3.org/2002/07/owl#",
    },
    {
        prefix: "rdf",
        url: "http://www.w3.org/1999/02/22-rdf-syntax-ns#"
    },
    {
        prefix: "rdfs",
        url: "http://www.w3.org/2000/01/rdf-schema#"
    },
    {
        prefix: "xsd",
        url: "http://www.w3.org/2001/XMLSchema#"
    },
    {
        prefix: "vs",
        url: "http://www.w3.org/2003/06/sw-vocab-status/ns#"
    },
    {
        prefix: "schema",
        url: "http://schema.org/"
    },
    {
        prefix: "jsonld",
        url: "http://www.w3.org/ns/json-ld#"
    },
    {
        prefix: "foaf",
        url: "http://xmlns.com/foaf/0.1/"
    }
];

/**
 * Some prefixes are not dependent on the users' vocabulary but, rather, on the
 * specificities of a particular serialization. These should not be filtered out
 * when optimizing the prefixes...
 */
export const requiredTurtlePrefixes: string[] = ["vs", "owl", "rdf", "xsd", "jsonld", "schema"];
export const requiredJsonPrefixes: string[] = ["vs", "jsonld", "owl", "xsd", "schema"];
