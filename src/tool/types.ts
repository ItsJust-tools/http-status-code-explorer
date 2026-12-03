export interface HttpItem {
  /** Numeric status code, e.g. 404. */
  code: number;
  /** Category label, e.g. `4xx Client Error`. */
  category: string;
  /** Short human readable description. */
  description: string;
  /** Official name per the relevant RFC. */
  officialName: string;
}

/** Tool specific state for the HTTP Status Code Explorer. */
export interface ToolState {
  /** The selected status code, or null when none is selected. */
  selectedCode: number | null;
  /** Category filter (e.g. `2xx Success`), or null for all codes. */
  filterCategory: string | null;
  /** Free text search over code/description. */
  query: string;
  /** Recently viewed codes, newest first. */
  recent: number[];
}

/** Maximum number of recently viewed codes kept in state. */
export const MAX_RECENT = 20;

/** All status codes known to the tool, ordered by code. */
export const HTTP_CODES: HttpItem[] = [
  { code: 100, category: '1xx Informational', description: 'Continue', officialName: 'Continue' },
  {
    code: 101,
    category: '1xx Informational',
    description: 'Switching Protocols',
    officialName: 'Switching Protocols',
  },
  {
    code: 102,
    category: '1xx Informational',
    description: 'Processing',
    officialName: 'Processing (WebDAV)',
  },
  {
    code: 103,
    category: '1xx Informational',
    description: 'Early Hints',
    officialName: 'Early Hints',
  },
  { code: 200, category: '2xx Success', description: 'OK', officialName: 'OK' },
  { code: 201, category: '2xx Success', description: 'Created', officialName: 'Created' },
  { code: 202, category: '2xx Success', description: 'Accepted', officialName: 'Accepted' },
  {
    code: 203,
    category: '2xx Success',
    description: 'Non-Authoritative Information',
    officialName: 'Non-Authoritative Information',
  },
  { code: 204, category: '2xx Success', description: 'No Content', officialName: 'No Content' },
  {
    code: 205,
    category: '2xx Success',
    description: 'Reset Content',
    officialName: 'Reset Content',
  },
  {
    code: 206,
    category: '2xx Success',
    description: 'Partial Content',
    officialName: 'Partial Content (RFC 7233)',
  },
  {
    code: 207,
    category: '2xx Success',
    description: 'Multi-Status',
    officialName: 'Multi-Status (WebDAV)',
  },
  {
    code: 208,
    category: '2xx Success',
    description: 'Already Reported',
    officialName: 'Already Reported (WebDAV)',
  },
  {
    code: 226,
    category: '2xx Success',
    description: 'IM Used',
    officialName: 'IM Used (RFC 3229)',
  },
  {
    code: 300,
    category: '3xx Redirection',
    description: 'Multiple Choices',
    officialName: 'Multiple Choices',
  },
  {
    code: 301,
    category: '3xx Redirection',
    description: 'Moved Permanently',
    officialName: 'Moved Permanently',
  },
  {
    code: 302,
    category: '3xx Redirection',
    description: 'Found (Moved Temporarily)',
    officialName: 'Found',
  },
  { code: 303, category: '3xx Redirection', description: 'See Other', officialName: 'See Other' },
  {
    code: 304,
    category: '3xx Redirection',
    description: 'Not Modified',
    officialName: 'Not Modified (RFC 7232)',
  },
  { code: 305, category: '3xx Redirection', description: 'Use Proxy', officialName: 'Use Proxy' },
  {
    code: 306,
    category: '3xx Redirection',
    description: 'Switch Proxy',
    officialName: 'Switch Proxy (deprecated)',
  },
  {
    code: 307,
    category: '3xx Redirection',
    description: 'Temporary Redirect',
    officialName: 'Temporary Redirect',
  },
  {
    code: 308,
    category: '3xx Redirection',
    description: 'Permanent Redirect',
    officialName: 'Permanent Redirect (RFC 7538)',
  },
  {
    code: 400,
    category: '4xx Client Error',
    description: 'Bad Request',
    officialName: 'Bad Request (RFC 7231)',
  },
  {
    code: 401,
    category: '4xx Client Error',
    description: 'Unauthorized',
    officialName: 'Unauthorized',
  },
  {
    code: 402,
    category: '4xx Client Error',
    description: 'Payment Required',
    officialName: 'Payment Required',
  },
  { code: 403, category: '4xx Client Error', description: 'Forbidden', officialName: 'Forbidden' },
  { code: 404, category: '4xx Client Error', description: 'Not Found', officialName: 'Not Found' },
  {
    code: 405,
    category: '4xx Client Error',
    description: 'Method Not Allowed',
    officialName: 'Method Not Allowed',
  },
  {
    code: 406,
    category: '4xx Client Error',
    description: 'Not Acceptable',
    officialName: 'Not Acceptable (RFC 7231)',
  },
  {
    code: 407,
    category: '4xx Client Error',
    description: 'Proxy Authentication Required',
    officialName: 'Proxy Authentication Required',
  },
  {
    code: 408,
    category: '4xx Client Error',
    description: 'Request Timeout',
    officialName: 'Request Timeout',
  },
  {
    code: 409,
    category: '4xx Client Error',
    description: 'Conflict',
    officialName: 'Conflict (RFC 7231)',
  },
  { code: 410, category: '4xx Client Error', description: 'Gone', officialName: 'Gone (RFC 7231)' },
  {
    code: 411,
    category: '4xx Client Error',
    description: 'Length Required',
    officialName: 'Length Required (RFC 7231)',
  },
  {
    code: 412,
    category: '4xx Client Error',
    description: 'Precondition Failed',
    officialName: 'Precondition Failed (RFC 7232)',
  },
  {
    code: 413,
    category: '4xx Client Error',
    description: 'Payload Too Large',
    officialName: 'Payload Too Large (RFC 7231)',
  },
  {
    code: 414,
    category: '4xx Client Error',
    description: 'URI Too Long',
    officialName: 'URI Too Long (RFC 7231)',
  },
  {
    code: 415,
    category: '4xx Client Error',
    description: 'Unsupported Media Type',
    officialName: 'Unsupported Media Type (RFC 7231)',
  },
  {
    code: 416,
    category: '4xx Client Error',
    description: 'Range Not Satisfiable',
    officialName: 'Range Not Satisfiable (RFC 7233)',
  },
  {
    code: 417,
    category: '4xx Client Error',
    description: 'Expectation Failed',
    officialName: 'Expectation Failed (RFC 7231)',
  },
  {
    code: 418,
    category: '4xx Client Error',
    description: "I'm a teapot",
    officialName: "I'm a teapot (RFC 2324 / April 1)",
  },
  {
    code: 421,
    category: '4xx Client Error',
    description: 'Misdirected Request',
    officialName: 'Misdirected Request (RFC 7540)',
  },
  {
    code: 422,
    category: '4xx Client Error',
    description: 'Unprocessable Entity',
    officialName: 'Unprocessable Entity (WebDAV RFC 4918)',
  },
  {
    code: 423,
    category: '4xx Client Error',
    description: 'Locked',
    officialName: 'Locked (WebDAV)',
  },
  {
    code: 424,
    category: '4xx Client Error',
    description: 'Failed Dependency',
    officialName: 'Failed Dependency (WebDAV)',
  },
  {
    code: 425,
    category: '4xx Client Error',
    description: 'Too Early',
    officialName: 'Too Early (RFC 8470)',
  },
  {
    code: 426,
    category: '4xx Client Error',
    description: 'Upgrade Required',
    officialName: 'Upgrade Required',
  },
  {
    code: 428,
    category: '4xx Client Error',
    description: 'Precondition Required',
    officialName: 'Precondition Required (RFC 6585)',
  },
  {
    code: 429,
    category: '4xx Client Error',
    description: 'Too Many Requests',
    officialName: 'Too Many Requests (RFC 6585)',
  },
  {
    code: 431,
    category: '4xx Client Error',
    description: 'Request Header Fields Too Large',
    officialName: 'Request Header Fields Too Large (RFC 6585)',
  },
  {
    code: 451,
    category: '4xx Client Error',
    description: 'Unavailable For Legal Reasons',
    officialName: 'Unavailable For Legal Reasons (RFC 7725)',
  },
  {
    code: 500,
    category: '5xx Server Error',
    description: 'Internal Server Error',
    officialName: 'Internal Server Error',
  },
  {
    code: 501,
    category: '5xx Server Error',
    description: 'Not Implemented',
    officialName: 'Not Implemented',
  },
  {
    code: 502,
    category: '5xx Server Error',
    description: 'Bad Gateway',
    officialName: 'Bad Gateway',
  },
  {
    code: 503,
    category: '5xx Server Error',
    description: 'Service Unavailable',
    officialName: 'Service Unavailable',
  },
  {
    code: 504,
    category: '5xx Server Error',
    description: 'Gateway Timeout',
    officialName: 'Gateway Timeout',
  },
  {
    code: 505,
    category: '5xx Server Error',
    description: 'HTTP Version Not Supported',
    officialName: 'HTTP Version Not Supported',
  },
  {
    code: 506,
    category: '5xx Server Error',
    description: 'Variant Also Negotiates',
    officialName: 'Variant Also Negotiates (RFC 2295)',
  },
  {
    code: 507,
    category: '5xx Server Error',
    description: 'Insufficient Storage',
    officialName: 'Insufficient Storage (WebDAV RFC 4918)',
  },
  {
    code: 508,
    category: '5xx Server Error',
    description: 'Loop Detected',
    officialName: 'Loop Detected (WebDAV RFC 5842)',
  },
  {
    code: 510,
    category: '5xx Server Error',
    description: 'Not Extended',
    officialName: 'Not Extended (RFC 2774)',
  },
  {
    code: 511,
    category: '5xx Server Error',
    description: 'Network Authentication Required',
    officialName: 'Network Authentication Required (RFC 6585)',
  },
];

/** Default tool state. */
export const DEFAULT_STATE: ToolState = {
  selectedCode: null,
  filterCategory: null,
  query: '',
  recent: [],
};

/** Distinct category labels, in order of appearance. */
export const CATEGORIES: string[] = Array.from(new Set(HTTP_CODES.map((item) => item.category)));

/** Find a status code by its numeric value. */
export function findCode(code: number): HttpItem | undefined {
  return HTTP_CODES.find((item) => item.code === code);
}

/** Validate that a value is a plausible HTTP status code. */
export function isValidCode(value: number): boolean {
  return Number.isInteger(value) && value >= 100 && value <= 599;
}

/** Filter codes by category and free text query. */
export function filterCodes(state: ToolState): HttpItem[] {
  const query = state.query.trim().toLowerCase();
  return HTTP_CODES.filter((item) => {
    if (state.filterCategory && item.category !== state.filterCategory) return false;
    if (!query) return true;
    return (
      String(item.code).includes(query) ||
      item.description.toLowerCase().includes(query) ||
      item.officialName.toLowerCase().includes(query)
    );
  });
}

/** Record a viewed code, deduped, newest first, capped at MAX_RECENT. */
export function withRecent(state: ToolState, code: number): ToolState {
  const recent = [code, ...state.recent.filter((c) => c !== code)].slice(0, MAX_RECENT);
  return { ...state, recent };
}
