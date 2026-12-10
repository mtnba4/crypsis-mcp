export const CORE_TOOLS = [
    {
        name: "crypsis_navigate",
        description: "Navigate the active page to an HTTP/HTTPS URL or local file path using Camoufox stealth. Waits for the specified lifecycle event (default 'domcontentloaded') and returns an empty success confirmation or navigation error. Prefer crypsis_reload to refresh the current URL or crypsis_go_back/crypsis_go_forward for history.",
        annotations: {
            title: "Navigate to URL",
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: false,
            openWorldHint: true
        },
        inputSchema: {
            type: "object",
            properties: {
                url: { type: "string", description: "Target HTTP/HTTPS URL or local file path to open." },
                wait_until: { type: "string", enum: ["load", "domcontentloaded", "networkidle", "commit"], description: "Playwright navigation wait event (default 'domcontentloaded')." },
                timeout: { type: "number", description: "Maximum navigation wait time in milliseconds (default 90000)." }
            },
            required: ["url"]
        }
    },
    {
        name: "crypsis_get_state",
        description: "Return the current page URL, document title, and document.readyState as JSON without modifying page state. Use this lightweight check before scraping or interacting, rather than fetching full HTML with crypsis_get_content.",
        annotations: {
            title: "Get Page State",
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
            openWorldHint: false
        },
        inputSchema: { type: "object", properties: {} }
    },
    {
        name: "crypsis_get_content",
        description: "Extract the full rendered HTML markup of the active page using a resilient multi-tier fallback (JS Evaluate -> CDP -> Native). Returns raw HTML string (truncated at 100k chars). Prefer crypsis_snapshot for semantic text, crypsis_search for targeted text lookup, or crypsis_save_html_document to write directly to disk.",
        annotations: {
            title: "Get Page HTML Content",
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
            openWorldHint: false
        },
        inputSchema: { type: "object", properties: {} }
    },
    {
        name: "crypsis_get_dom",
        description: "Extract a structured JSON DOM tree (nodeName, attributes, children) for the document or a matching CSS selector. Automatically falls back to DOM serialization on Camoufox/Firefox when Chromium CDP is unavailable. Prefer crypsis_snapshot for readable text/ARIA roles or crypsis_find_elements for simple attribute lists; avoid depth -1 on huge pages.",
        annotations: {
            title: "Get Structured DOM Tree",
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
            openWorldHint: false
        },
        inputSchema: {
            type: "object",
            properties: {
                selector: { type: "string", description: "Optional CSS selector to scope the returned DOM subtree; omit for document root." },
                depth: { type: "number", description: "Maximum tree depth to serialize (default 4; use -1 for full tree)." },
                pierce: { type: "boolean", description: "Whether to pierce shadow DOM boundaries when CDP is available (default true)." }
            }
        }
    },
    {
        name: "crypsis_snapshot",
        description: "Capture the page accessibility/ARIA tree (falls back to ARIA YAML snapshot on playwright-core >=1.59) without modifying the page. Prefer this over crypsis_get_content or crypsis_get_dom for fast, token-efficient semantic reading and locating interactive elements.",
        annotations: {
            title: "Get Accessibility Snapshot",
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
            openWorldHint: false
        },
        inputSchema: { type: "object", properties: {} }
    },
    {
        name: "crypsis_search",
        description: "Search visible document.body.innerText for a plain string or regular expression and return up to 50 matches with index and surrounding context snippets. Read-only and non-mutating. Use instead of crypsis_get_content when checking for specific text or patterns on large pages.",
        annotations: {
            title: "Search Page Text",
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
            openWorldHint: false
        },
        inputSchema: {
            type: "object",
            properties: {
                query: { type: "string", description: "Substring or regular expression pattern to match against visible page text." },
                isRegex: { type: "boolean", description: "Interpret query as a JavaScript RegExp pattern if true (default false)." },
                caseInsensitive: { type: "boolean", description: "Perform case-insensitive matching if true (default true)." }
            },
            required: ["query"]
        }
    },
    {
        name: "crypsis_find_elements",
        description: "Query all DOM elements matching a CSS selector and return up to 50 items with tagName, text, href, value, and id. Read-only. Prefer this over crypsis_get_dom when you only need a list of links, buttons, or element attributes.",
        annotations: {
            title: "Find Matching Elements",
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
            openWorldHint: false
        },
        inputSchema: {
            type: "object",
            properties: {
                selector: { type: "string", description: "CSS or Playwright selector to match elements against." }
            },
            required: ["selector"]
        }
    },
    {
        name: "crypsis_screenshot",
        description: "Capture a PNG screenshot of the current viewport and save it to the active workspace, overwriting any existing file at that path. Does not modify page state. Prefer crypsis_full_screenshot to capture below-the-fold content or crypsis_snapshot for text-only inspection.",
        annotations: {
            title: "Take Viewport Screenshot",
            readOnlyHint: false,
            destructiveHint: true,
            idempotentHint: true,
            openWorldHint: false
        },
        inputSchema: {
            type: "object",
            properties: {
                name: { type: "string", description: "Output filename or path relative to workspace; '.png' is appended if omitted (e.g. 'view.png')." }
            },
            required: ["name"]
        }
    },
    {
        name: "crypsis_full_screenshot",
        description: "Capture a full-page PNG screenshot (scrolling the entire document height) and save it to the active workspace, overwriting any existing file at that path. Prefer crypsis_screenshot for fast viewport-only captures or crypsis_pdf_save for PDF output; very tall infinite-scroll pages may take longer.",
        annotations: {
            title: "Take Full-Page Screenshot",
            readOnlyHint: false,
            destructiveHint: true,
            idempotentHint: true,
            openWorldHint: false
        },
        inputSchema: {
            type: "object",
            properties: {
                name: { type: "string", description: "Output filename or path relative to workspace; '.png' is appended if omitted (e.g. 'full.png')." }
            },
            required: ["name"]
        }
    },
    {
        name: "crypsis_save_html_document",
        description: "Write the current page's full rendered HTML markup directly to a file in the active workspace, overwriting if the file already exists. Use this instead of crypsis_get_content when preserving complete HTML exceeding the 100k-character response limit.",
        annotations: {
            title: "Save HTML Document",
            readOnlyHint: false,
            destructiveHint: true,
            idempotentHint: true,
            openWorldHint: false
        },
        inputSchema: {
            type: "object",
            properties: {
                filepath: { type: "string", description: "Destination filename or path relative to workspace (e.g. 'page.html')." }
            },
            required: ["filepath"]
        }
    },
    {
        name: "crypsis_pdf_save",
        description: "Save the current page as a PDF file in the active workspace (overwriting any existing file), automatically falling back to a full-page JPEG-wrapped PDF 1.4 document on Camoufox/Firefox where native page.pdf() is unsupported. Prefer crypsis_full_screenshot for raw PNG images.",
        annotations: {
            title: "Save Page as PDF",
            readOnlyHint: false,
            destructiveHint: true,
            idempotentHint: true,
            openWorldHint: false
        },
        inputSchema: {
            type: "object",
            properties: {
                path: { type: "string", description: "Destination filename or path relative to workspace; '.pdf' is appended if omitted." }
            },
            required: ["path"]
        }
    },
    {
        name: "crypsis_click",
        description: "Scroll an element into view and click it using humanized Bézier-curve mouse movement, micro-overshoot, and randomized dwell delays. May trigger navigation or state changes on the page. Use crypsis_select_option for <select> dropdowns or crypsis_solve_captcha for Turnstile/reCAPTCHA frames.",
        annotations: {
            title: "Humanized Click",
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: false,
            openWorldHint: false
        },
        inputSchema: {
            type: "object",
            properties: {
                selector: { type: "string", description: "CSS or Playwright selector targeting the element to click." }
            },
            required: ["selector"]
        }
    },
    {
        name: "crypsis_type",
        description: "Focus an input element and type text character-by-character with randomized human latency and occasional realistic typo/backspace corrections. Appends to existing text without clearing first. Prefer crypsis_set_inputs to clear and batch-fill multiple fields at once.",
        annotations: {
            title: "Humanized Type",
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: false,
            openWorldHint: false
        },
        inputSchema: {
            type: "object",
            properties: {
                selector: { type: "string", description: "CSS or Playwright selector targeting the input or textarea." },
                text: { type: "string", description: "Text string to type into the focused element." }
            },
            required: ["selector", "text"]
        }
    },
    {
        name: "crypsis_get_inputs",
        description: "Inspect all visible interactive form controls (input, textarea, select) on the page and return an array of objects with selector, type, name, placeholder, label, value, and dropdown options. Read-only. Call this before crypsis_set_inputs to discover exact selectors and option values.",
        annotations: {
            title: "Get Interactive Form Inputs",
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
            openWorldHint: false
        },
        inputSchema: { type: "object", properties: {} }
    },
    {
        name: "crypsis_set_inputs",
        description: "Batch-fill multiple form fields in one call, returning per-selector status ('filled' or 'error'). Automatically handles <select> dropdowns (selectOption), checkboxes/radios (setChecked), and text inputs (clears and types with human latency). Discover selectors first via crypsis_get_inputs.",
        annotations: {
            title: "Batch Fill Form Inputs",
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: true,
            openWorldHint: false
        },
        inputSchema: {
            type: "object",
            properties: {
                values: {
                    type: "object",
                    description: "Object mapping CSS selectors to values, e.g. {'#email': 'user@example.com', '#agree': true}.",
                    additionalProperties: true
                },
                inputs: {
                    type: "array",
                    description: "Alternative array format of { selector, value } objects if 'values' map is not used.",
                    items: {
                        type: "object",
                        properties: {
                            selector: { type: "string", description: "CSS selector of the input." },
                            value: { description: "Value to fill, select, or check." }
                        }
                    }
                }
            }
        }
    },
    {
        name: "crypsis_select_option",
        description: "Select an option on a <select> dropdown element by option value or label and return selected values. Use crypsis_get_inputs first to inspect available option values, or crypsis_set_inputs when filling multiple fields together.",
        annotations: {
            title: "Select Dropdown Option",
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: true,
            openWorldHint: false
        },
        inputSchema: {
            type: "object",
            properties: {
                selector: { type: "string", description: "CSS or Playwright selector targeting the <select> element." },
                value: { type: "string", description: "Option value attribute or label string to select." }
            },
            required: ["selector", "value"]
        }
    },
    {
        name: "crypsis_hover",
        description: "Move the cursor over an element matching the selector to trigger hover menus or tooltips without clicking. Use crypsis_click to activate buttons/links or crypsis_wait_for_selector if hover reveals dynamic elements.",
        annotations: {
            title: "Hover Over Element",
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: true,
            openWorldHint: false
        },
        inputSchema: {
            type: "object",
            properties: {
                selector: { type: "string", description: "CSS or Playwright selector targeting the element to hover." }
            },
            required: ["selector"]
        }
    },
    {
        name: "crypsis_press_key",
        description: "Dispatch a keyboard key press (e.g. 'Enter', 'Tab', 'Escape', 'ArrowDown') to the currently focused element or page. Use after crypsis_type to submit forms, or to dismiss modals; use crypsis_type for typing multi-character strings.",
        annotations: {
            title: "Press Keyboard Key",
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: false,
            openWorldHint: false
        },
        inputSchema: {
            type: "object",
            properties: {
                key: { type: "string", description: "Playwright key name such as 'Enter', 'Tab', 'Escape', 'Backspace', or 'ArrowDown'." }
            },
            required: ["key"]
        }
    },
    {
        name: "crypsis_evaluate",
        description: "Execute arbitrary JavaScript in the active page context (supports async functions/promises) and return the JSON-serialized result. Can mutate DOM, storage, or trigger network requests; throws an error if the script throws. Prefer read-only tools (crypsis_get_state, crypsis_get_dom, crypsis_search) when full JS execution is unnecessary.",
        annotations: {
            title: "Evaluate JavaScript",
            readOnlyHint: false,
            destructiveHint: true,
            idempotentHint: false,
            openWorldHint: false
        },
        inputSchema: {
            type: "object",
            properties: {
                script: { type: "string", description: "JavaScript expression or function body to evaluate inside the page window context." }
            },
            required: ["script"]
        }
    },
    {
        name: "crypsis_wait_for_selector",
        description: "Pause until an element matching the CSS selector is attached and visible in the DOM, or throw on timeout. Non-mutating. Use after crypsis_click or crypsis_navigate when waiting for dynamic SPA content before extracting data.",
        annotations: {
            title: "Wait for Selector",
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
            openWorldHint: false
        },
        inputSchema: {
            type: "object",
            properties: {
                selector: { type: "string", description: "CSS or Playwright selector to wait for." },
                timeout: { type: "number", description: "Maximum wait time in milliseconds (default 30000)." }
            },
            required: ["selector"]
        }
    },
    {
        name: "crypsis_wait_for_navigation",
        description: "Wait for the current page to complete a pending navigation or redirect, or throw on timeout. Non-mutating. Use after clicking a link or submitting a form that triggers a full-page reload rather than an AJAX update.",
        annotations: {
            title: "Wait for Navigation",
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
            openWorldHint: true
        },
        inputSchema: {
            type: "object",
            properties: {
                timeout: { type: "number", description: "Maximum wait time in milliseconds (default 30000)." }
            }
        }
    },
    {
        name: "crypsis_reload",
        description: "Reload the current page and wait for 'domcontentloaded'. Discards unsaved client-side form state and re-fetches network resources. Use after crypsis_cookies_set or crypsis_cookies_clear to apply updated session cookies.",
        annotations: {
            title: "Reload Page",
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: true,
            openWorldHint: true
        },
        inputSchema: { type: "object", properties: {} }
    },
    {
        name: "crypsis_go_back",
        description: "Navigate one step backward in the active tab's browser history. Use crypsis_navigate to jump directly to a specific URL instead.",
        annotations: {
            title: "Navigate Back",
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: false,
            openWorldHint: true
        },
        inputSchema: { type: "object", properties: {} }
    },
    {
        name: "crypsis_go_forward",
        description: "Navigate one step forward in the active tab's browser history after calling crypsis_go_back. Use crypsis_navigate to open a new URL directly.",
        annotations: {
            title: "Navigate Forward",
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: false,
            openWorldHint: true
        },
        inputSchema: { type: "object", properties: {} }
    },
    {
        name: "crypsis_solve_captcha",
        description: "Scan the active page for interactive Cloudflare Turnstile, Google reCAPTCHA v2, or hCaptcha frames and perform humanized Bézier mouse click-through, returning { solved, type, message }. Use when a verification challenge blocks scraping; visual image-grid puzzles may still require human intervention.",
        annotations: {
            title: "Solve CAPTCHA / Turnstile",
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: false,
            openWorldHint: true
        },
        inputSchema: {
            type: "object",
            properties: {
                timeout: { type: "number", description: "Verification wait timeout in milliseconds after clicking (default 15000)." }
            }
        }
    },
    {
        name: "crypsis_xhr_get",
        description: "Inspect the captured request (url, method, headers, body, timestamp) and response (status, headers, bodySample, timing) for a given requestId. Read-only; response bodies are only present if captureResponseBodies is enabled and truncated at 20k chars. Obtain requestIds from the crypsis://logs/requests resource or crypsis_get_request_logs; use crypsis_xhr_edit_send to replay.",
        annotations: {
            title: "Inspect Captured XHR/Fetch",
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
            openWorldHint: false
        },
        inputSchema: {
            type: "object",
            properties: {
                requestId: { type: "string", description: "Unique request ID from crypsis://logs/requests or crypsis_get_request_logs." }
            },
            required: ["requestId"]
        }
    },
    {
        name: "crypsis_xhr_edit_send",
        description: "Send a new HTTP/Fetch request or replay a captured requestId with modified URL, method, headers, or body, returning { status, statusText, headers, body }. Executes inside the active page via window.fetch(..., { credentials: 'include' }) by default to preserve session cookies and bypass CORS/WAF checks. Use crypsis_xhr_get first to inspect the original request.",
        annotations: {
            title: "Edit & Send XHR/Fetch Request",
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: false,
            openWorldHint: true
        },
        inputSchema: {
            type: "object",
            properties: {
                requestId: { type: "string", description: "Optional captured requestId to clone method, URL, headers, and body from." },
                url: { type: "string", description: "Target URL (required unless requestId is provided)." },
                method: { type: "string", description: "HTTP method such as GET, POST, PUT, PATCH, or DELETE (default 'GET')." },
                headers: { type: "object", description: "Key-value map of HTTP headers to set or override.", additionalProperties: { type: "string" } },
                body: { type: "string", description: "Request payload string or JSON body for non-GET/HEAD requests." },
                inBrowserContext: { type: "boolean", description: "Run window.fetch inside the active page context to keep cookies/TLS (default true); set false to use Playwright's APIRequestContext." }
            }
        }
    },
    {
        name: "crypsis_cookies_get",
        description: "Return cookies from the browser context as an array of Playwright cookie objects (name, value, domain, path, expires, httpOnly, secure, sameSite). Read-only. Omit 'urls' to return cookies for all domains, or supply URLs to filter; call before crypsis_cookies_clear or crypsis_cookies_set to back up state.",
        annotations: {
            title: "Get Browser Cookies",
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
            openWorldHint: false
        },
        inputSchema: {
            type: "object",
            properties: {
                urls: {
                    type: "array",
                    description: "Optional list of URLs to filter returned cookies (e.g. ['https://example.com']). Omit to return all cookies in the context.",
                    items: { type: "string" }
                }
            }
        }
    },
    {
        name: "crypsis_cookies_set",
        description: "Inject or overwrite cookies in the persistent browser context (automatically sanitizing invalid sameSite values). Mutates session auth state; call crypsis_reload afterwards so open pages pick up the new cookies. Use crypsis_cookies_get to inspect existing cookies first.",
        annotations: {
            title: "Set Browser Cookies",
            readOnlyHint: false,
            destructiveHint: false,
            idempotentHint: true,
            openWorldHint: false
        },
        inputSchema: {
            type: "object",
            properties: {
                cookies: {
                    type: "array",
                    description: "Array of Playwright cookie objects ({ name, value, domain/url, path, expires, httpOnly, secure, sameSite }).",
                    items: { type: "object" }
                }
            },
            required: ["cookies"]
        }
    },
    {
        name: "crypsis_cookies_clear",
        description: "Irreversibly delete all cookies across the entire browser context (not scoped to a single origin). Active pages may require crypsis_reload to reflect the logged-out state. Call crypsis_cookies_get to back up sessions first, or use crypsis_cookies_set to overwrite specific cookies.",
        annotations: {
            title: "Clear All Cookies",
            readOnlyHint: false,
            destructiveHint: true,
            idempotentHint: true,
            openWorldHint: false
        },
        inputSchema: { type: "object", properties: {} }
    },
    {
        name: "crypsis_export_har",
        description: "Convert all in-memory captured network requests and responses into a HAR 1.2 JSON file in the active workspace, overwriting any existing file at that path. Use crypsis_xhr_get for inspecting a single request without writing to disk.",
        annotations: {
            title: "Export Traffic to HAR",
            readOnlyHint: false,
            destructiveHint: true,
            idempotentHint: true,
            openWorldHint: false
        },
        inputSchema: {
            type: "object",
            properties: {
                filename: { type: "string", description: "Output HAR filename or path relative to workspace (e.g. 'traffic.har')." }
            },
            required: ["filename"]
        }
    }
];

export const ADVANCED_TOOLS = [
    {
        name: "crypsis_open_file",
        description: "Open a local file in the active browser tab using the file:// protocol, resolving relative paths against the active workspace. Use crypsis_file_upload to attach a file to a web form instead.",
        annotations: { title: "Open Local File", readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: false },
        inputSchema: {
            type: "object",
            properties: { filepath: { type: "string", description: "Local file path (relative to workspace or absolute) to open." } },
            required: ["filepath"]
        }
    },
    {
        name: "crypsis_load_file",
        description: "Load a local file into a target <input type='file'> selector if provided, or navigate the page to it via file://. Prefer crypsis_file_upload for standard form file uploads.",
        annotations: { title: "Load Local File", readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: false },
        inputSchema: {
            type: "object",
            properties: {
                filepath: { type: "string", description: "Local file path (relative to workspace or absolute)." },
                selector: { type: "string", description: "Optional CSS selector of an <input type='file'> element." }
            },
            required: ["filepath"]
        }
    },
    {
        name: "crypsis_debug_js",
        description: "Inspect or debug page JavaScript. 'list_scripts' works on all engines via DOM; breakpoint, stepping, and hot-patching actions require Chromium CDP and return an error on Camoufox/Firefox.",
        annotations: { title: "Debug Page JavaScript", readOnlyHint: false, destructiveHint: true, idempotentHint: false, openWorldHint: false },
        inputSchema: {
            type: "object",
            properties: {
                action: {
                    type: "string",
                    description: "Debugger operation to execute.",
                    enum: ["list_scripts", "get_script_source", "set_breakpoint", "remove_breakpoint", "pause", "resume", "step_over", "step_into", "step_out", "evaluate_on_call_frame", "override_script", "hot_patch"]
                },
                scriptId: { type: "string", description: "CDP script ID for source retrieval or breakpoint placement." },
                url: { type: "string", description: "Script URL for URL-based breakpoints." },
                lineNumber: { type: "number", description: "Zero-based line number for breakpoints." },
                columnNumber: { type: "number", description: "Zero-based column number for breakpoints." },
                condition: { type: "string", description: "Optional JavaScript breakpoint condition." },
                breakpointId: { type: "string", description: "Breakpoint ID to remove." },
                callFrameId: { type: "string", description: "Paused call frame ID for evaluation." },
                expression: { type: "string", description: "JavaScript expression to evaluate on a paused call frame." },
                scriptSource: { type: "string", description: "Replacement script source for hot_patch / override_script." }
            },
            required: ["action"]
        }
    },
    {
        name: "crypsis_tab_list",
        description: "List all open browser tabs with their index, URL, and title. Read-only. Call before crypsis_switch_tab or crypsis_close_tab.",
        annotations: { title: "List Browser Tabs", readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
        inputSchema: { type: "object", properties: {} }
    },
    {
        name: "crypsis_new_tab",
        description: "Open a new browser tab in the active context and optionally navigate it to a URL.",
        annotations: { title: "Open New Tab", readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: true },
        inputSchema: {
            type: "object",
            properties: { url: { type: "string", description: "Optional URL to open in the newly created tab." } }
        }
    },
    {
        name: "crypsis_switch_tab",
        description: "Bring an existing browser tab to focus by its zero-based index from crypsis_tab_list.",
        annotations: { title: "Switch Browser Tab", readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: false },
        inputSchema: {
            type: "object",
            properties: { index: { type: "number", description: "Zero-based tab index from crypsis_tab_list." } },
            required: ["index"]
        }
    },
    {
        name: "crypsis_close_tab",
        description: "Close a browser tab by its zero-based index from crypsis_tab_list. Discards unsaved state in that tab.",
        annotations: { title: "Close Browser Tab", readOnlyHint: false, destructiveHint: true, idempotentHint: false, openWorldHint: false },
        inputSchema: {
            type: "object",
            properties: { index: { type: "number", description: "Zero-based tab index to close." } }
        }
    },
    {
        name: "crypsis_resize",
        description: "Resize the active page viewport dimensions in CSS pixels.",
        annotations: { title: "Resize Viewport", readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: false },
        inputSchema: {
            type: "object",
            properties: {
                width: { type: "number", description: "Viewport width in pixels." },
                height: { type: "number", description: "Viewport height in pixels." }
            },
            required: ["width", "height"]
        }
    },
    {
        name: "crypsis_mouse_click_xy",
        description: "Move the cursor to viewport coordinates (x, y) using humanized easing and click. Use crypsis_click when a CSS selector is available.",
        annotations: { title: "Click at Coordinates", readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: false },
        inputSchema: {
            type: "object",
            properties: {
                x: { type: "number", description: "Horizontal viewport coordinate in pixels." },
                y: { type: "number", description: "Vertical viewport coordinate in pixels." }
            },
            required: ["x", "y"]
        }
    },
    {
        name: "crypsis_mouse_move_xy",
        description: "Move the mouse cursor to viewport coordinates (x, y) with randomized easing steps without clicking.",
        annotations: { title: "Move Mouse to Coordinates", readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: false },
        inputSchema: {
            type: "object",
            properties: {
                x: { type: "number", description: "Horizontal viewport coordinate in pixels." },
                y: { type: "number", description: "Vertical viewport coordinate in pixels." }
            },
            required: ["x", "y"]
        }
    },
    {
        name: "crypsis_drag",
        description: "Drag an element matching the source selector and drop it onto the target selector.",
        annotations: { title: "Drag and Drop", readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: false },
        inputSchema: {
            type: "object",
            properties: {
                source: { type: "string", description: "CSS selector of the draggable source element." },
                target: { type: "string", description: "CSS selector of the drop target element." }
            },
            required: ["source", "target"]
        }
    },
    {
        name: "crypsis_verify_element_visible",
        description: "Check whether an element matching a CSS selector is currently visible in the page. Read-only; returns 'Visible' or 'Not Visible'.",
        annotations: { title: "Verify Element Visibility", readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
        inputSchema: {
            type: "object",
            properties: { selector: { type: "string", description: "CSS or Playwright selector to check." } },
            required: ["selector"]
        }
    },
    {
        name: "crypsis_file_upload",
        description: "Attach a local file (resolved relative to the active workspace) to an <input type='file'> element.",
        annotations: { title: "Upload File to Input", readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: false },
        inputSchema: {
            type: "object",
            properties: {
                selector: { type: "string", description: "CSS selector of the target <input type='file'> element." },
                path: { type: "string", description: "File path relative to workspace or absolute path to upload." }
            },
            required: ["selector", "path"]
        }
    },
    {
        name: "crypsis_get_console_logs",
        description: "Return captured browser console messages (log, warn, error) from the active session. Read-only.",
        annotations: { title: "Get Console Logs", readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
        inputSchema: { type: "object", properties: {} }
    },
    {
        name: "crypsis_clear_console_logs",
        description: "Irreversibly clear all in-memory captured browser console logs for the active session.",
        annotations: { title: "Clear Console Logs", readOnlyHint: false, destructiveHint: true, idempotentHint: true, openWorldHint: false },
        inputSchema: { type: "object", properties: {} }
    },
    {
        name: "crypsis_get_request_logs",
        description: "Return paginated HTTP request and response logs captured in memory during the session, optionally filtered by URL regex. Read-only; use crypsis_xhr_get with a returned ID for full headers/body.",
        annotations: { title: "Get Request Logs", readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
        inputSchema: {
            type: "object",
            properties: {
                filter: { type: "string", description: "Optional case-insensitive regex pattern to filter log URLs." },
                limit: { type: "number", description: "Maximum number of log entries to return (default 50)." },
                offset: { type: "number", description: "Number of entries to skip for pagination (default 0)." }
            }
        }
    },
    {
        name: "crypsis_clear_request_logs",
        description: "Irreversibly clear all in-memory HTTP request and response logs for the active session.",
        annotations: { title: "Clear Request Logs", readOnlyHint: false, destructiveHint: true, idempotentHint: true, openWorldHint: false },
        inputSchema: { type: "object", properties: {} }
    },
    {
        name: "crypsis_save_request_logs",
        description: "Write all in-memory HTTP request and response logs as JSON to a file in the active workspace (overwriting if it exists). Use crypsis_export_har for standard HAR 1.2 format.",
        annotations: { title: "Save Request Logs", readOnlyHint: false, destructiveHint: true, idempotentHint: true, openWorldHint: false },
        inputSchema: {
            type: "object",
            properties: { filename: { type: "string", description: "Output JSON filename or path relative to workspace." } },
            required: ["filename"]
        }
    },
    {
        name: "crypsis_set_headers",
        description: "Set global extra HTTP headers applied to all subsequent requests in the browser context.",
        annotations: { title: "Set Global HTTP Headers", readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: false },
        inputSchema: {
            type: "object",
            properties: {
                headers: { type: "object", description: "Key-value map of HTTP header names to values.", additionalProperties: { type: "string" } }
            },
            required: ["headers"]
        }
    },
    {
        name: "crypsis_set_scope",
        description: "Restrict browser navigations and optionally abort out-of-scope HTTP/HTTPS requests matching a regex pattern.",
        annotations: { title: "Set Navigation Scope", readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: false },
        inputSchema: {
            type: "object",
            properties: {
                regex: { type: "string", description: "Case-insensitive regex pattern of allowed URLs (omit to clear scope)." },
                blockRequests: { type: "boolean", description: "If true, abort subrequests outside scope; if false, only block top-level navigations." }
            }
        }
    },
    {
        name: "crypsis_network_replay",
        description: "Replay a previously captured requestId using Playwright's APIRequestContext with optional method, header, or body overrides. Prefer crypsis_xhr_edit_send to replay inside the live page context.",
        annotations: { title: "Replay Network Request", readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: true },
        inputSchema: {
            type: "object",
            properties: {
                requestId: { type: "string", description: "Captured request ID from crypsis_get_request_logs." },
                overrides: {
                    type: "object",
                    description: "Optional overrides for method, headers, or body.",
                    properties: {
                        method: { type: "string", description: "Override HTTP method." },
                        headers: { type: "object", description: "Headers to merge/override." },
                        body: { type: "string", description: "Override request body." }
                    }
                }
            },
            required: ["requestId"]
        }
    },
    {
        name: "crypsis_set_capture_mode",
        description: "Toggle response body capture for network logging. Capturing bodies increases memory usage on media-heavy sites.",
        annotations: { title: "Configure Capture Mode", readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: false },
        inputSchema: {
            type: "object",
            properties: {
                enabled: { type: "boolean", description: "Enable or disable capture mode." },
                includeResponseBodies: { type: "boolean", description: "Store up to 20k chars of text/JSON response bodies in logs." }
            },
            required: ["enabled"]
        }
    },
    {
        name: "crypsis_set_proxy",
        description: "Configure an upstream proxy server or revert to direct mode. Requires crypsis_restart if the browser is already running.",
        annotations: { title: "Configure Proxy", readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: false },
        inputSchema: {
            type: "object",
            properties: {
                enabled: { type: "boolean", description: "Set to false to force direct mode (no proxy)." },
                server: { type: "string", description: "Proxy server URL (e.g. 'http://host:port' or 'direct')." }
            }
        }
    },
    {
        name: "crypsis_restart",
        description: "Close the active Camoufox browser and trigger a clean server process reload (exit code 42) so new proxy, extension, or environment settings take effect.",
        annotations: { title: "Restart Browser & Server", readOnlyHint: false, destructiveHint: true, idempotentHint: true, openWorldHint: false },
        inputSchema: { type: "object", properties: {} }
    },
    {
        name: "crypsis_get_layers",
        description: "Audit visual UI layers (modals, overlays, sticky headers, popups, interactive elements) and detect element occlusion. Read-only.",
        annotations: { title: "Audit Visual UI Layers", readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
        inputSchema: {
            type: "object",
            properties: {
                selector: { type: "string", description: "Optional container CSS selector (default 'body')." },
                onlyInteractive: { type: "boolean", description: "Only audit interactive/overlay elements if true (default true)." }
            }
        }
    },
    {
        name: "crypsis_verify_layer_visibility",
        description: "Check whether elements matching a CSS selector are visible in the viewport or occluded by another element. Read-only.",
        annotations: { title: "Verify Layer Visibility", readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
        inputSchema: {
            type: "object",
            properties: { selector: { type: "string", description: "CSS selector of elements to audit for occlusion." } },
            required: ["selector"]
        }
    },
    {
        name: "crypsis_extension_install",
        description: "Install a browser addon/extension from a folder, .zip, or .crx into the persistent Camoufox profile. Requires crypsis_restart to load.",
        annotations: { title: "Install Browser Extension", readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: false },
        inputSchema: {
            type: "object",
            properties: { path: { type: "string", description: "Path to unpacked extension folder, .zip, or .crx archive." } },
            required: ["path"]
        }
    },
    {
        name: "crypsis_extension_uninstall",
        description: "Remove an installed extension from the persistent Camoufox profile by name, ID, or path. Requires crypsis_restart to unload.",
        annotations: { title: "Uninstall Browser Extension", readOnlyHint: false, destructiveHint: true, idempotentHint: true, openWorldHint: false },
        inputSchema: {
            type: "object",
            properties: { pathOrId: { type: "string", description: "Extension name, ID, or path to uninstall." } },
            required: ["pathOrId"]
        }
    },
    {
        name: "crypsis_extension_list",
        description: "List all extensions currently registered in the persistent Camoufox profile. Read-only.",
        annotations: { title: "List Installed Extensions", readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
        inputSchema: { type: "object", properties: {} }
    }
];

export function getToolsList(toolset = process.env.CRYPSIS_TOOLSET || "core") {
    const mode = String(toolset).toLowerCase();
    if (mode === "all" || mode === "full" || mode === "debug") {
        return [...CORE_TOOLS, ...ADVANCED_TOOLS];
    }
    return CORE_TOOLS;
}
