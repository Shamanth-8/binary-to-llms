"""logscope: a tiny log analyser built for the Python in depth lesson."""
from .parser import LogRecord, parse_line, parse_lines
from .stats import Summary, summarize

__all__ = ["LogRecord", "parse_line", "parse_lines", "Summary", "summarize"]
__version__ = "0.1.0"
