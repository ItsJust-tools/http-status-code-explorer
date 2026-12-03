import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Canvas } from '@/tool/components/Canvas';
import CanvasDefault from '@/tool/components/Canvas';
import { Toolbar } from '@/tool/components/Toolbar';
import ToolbarDefault from '@/tool/components/Toolbar';
import { Sidebar } from '@/tool/components/Sidebar';
import SidebarDefault from '@/tool/components/Sidebar';
import { CATEGORIES, DEFAULT_STATE, HTTP_CODES } from '@/tool/types';
import type { ToolState } from '@/tool/types';

function state(partial: Partial<ToolState> = {}): ToolState {
  return { ...DEFAULT_STATE, ...partial };
}

describe('tool components', () => {
  beforeEach(() => {
    Object.defineProperty(navigator, 'clipboard', {
      writable: true,
      value: { writeText: vi.fn().mockResolvedValue(undefined) },
    });
  });

  describe('Canvas', () => {
    it('exposes the named and default export', () => {
      expect(Canvas).toBeDefined();
      expect(CanvasDefault).toBe(Canvas);
    });

    it('renders the full code list and empty selection', () => {
      render(<Canvas state={state()} onChange={vi.fn()} />);
      expect(screen.queryByTestId('selected-card')).not.toBeInTheDocument();
      expect(screen.getAllByTestId(/^code-row-/)).toHaveLength(HTTP_CODES.length);
    });

    it('shows details for a selected code and copies them', async () => {
      render(<Canvas state={state({ selectedCode: 404 })} onChange={vi.fn()} />);
      expect(screen.getByTestId('selected-code')).toHaveTextContent('404');
      expect(screen.getByTestId('selected-name')).toHaveTextContent('Not Found');
      expect(screen.getByTestId('selected-description')).toHaveTextContent(/Not Found/);

      fireEvent.click(screen.getByTestId('btn-copy-selected'));
      await waitFor(() =>
        expect(navigator.clipboard.writeText as ReturnType<typeof vi.fn>).toHaveBeenCalledWith(
          '404 Not Found — Not Found'
        )
      );
      expect(screen.getByText('Copied!')).toBeInTheDocument();
    });

    it('selects a code from the list', () => {
      const onChange = vi.fn();
      render(<Canvas state={state()} onChange={onChange} />);
      fireEvent.click(screen.getByTestId('code-row-500'));
      const next = onChange.mock.calls[0]?.[0] as ToolState;
      expect(next.selectedCode).toBe(500);
      expect(next.recent).toEqual([500]);
    });

    it('looks up a custom code and reports invalid input', () => {
      const onChange = vi.fn();
      render(<Canvas state={state()} onChange={onChange} />);

      fireEvent.change(screen.getByTestId('input-code'), { target: { value: '12345' } });
      fireEvent.click(screen.getByTestId('btn-lookup'));
      expect(screen.getByTestId('code-error')).toHaveTextContent(/between 100 and 599/);
      expect(onChange).not.toHaveBeenCalled();

      onChange.mockClear();
      fireEvent.change(screen.getByTestId('input-code'), { target: { value: '301' } });
      fireEvent.click(screen.getByTestId('btn-lookup'));
      const next = onChange.mock.calls[0]?.[0] as ToolState;
      expect(next.selectedCode).toBe(301);
    });

    it('filters the visible list by category and query', () => {
      render(<Canvas state={state({ filterCategory: '4xx Client Error' })} onChange={vi.fn()} />);
      expect(screen.getAllByTestId(/^code-row-/).length).toBeLessThan(HTTP_CODES.length);
      expect(screen.getByTestId('code-row-404')).toBeInTheDocument();
      expect(screen.queryByTestId('code-row-200')).not.toBeInTheDocument();
    });
  });

  describe('Toolbar', () => {
    it('exposes the named and default export', () => {
      expect(Toolbar).toBeDefined();
      expect(ToolbarDefault).toBe(Toolbar);
    });

    it('renders category quick filters and stats', () => {
      render(<Toolbar state={state()} onChange={vi.fn()} onClear={vi.fn()} />);
      expect(screen.getByTestId('toolbar-stats')).toHaveTextContent(/63 of 63 codes/);
      for (const category of CATEGORIES) {
        expect(
          screen.getByTestId(`btn-category-${category.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}`)
        ).toBeInTheDocument();
      }
    });

    it('toggles category filters and clears filters', () => {
      const onChange = vi.fn();
      const { rerender } = render(
        <Toolbar state={state()} onChange={onChange} onClear={vi.fn()} />
      );
      fireEvent.click(screen.getByTestId('btn-category-2xx-success'));
      expect(onChange.mock.calls[0]?.[0]).toMatchObject({ filterCategory: '2xx Success' });

      // toggling again (with the updated state) clears the filter
      onChange.mockClear();
      rerender(
        <Toolbar
          state={state({ filterCategory: '2xx Success' })}
          onChange={onChange}
          onClear={vi.fn()}
        />
      );
      fireEvent.click(screen.getByTestId('btn-category-2xx-success'));
      expect(onChange.mock.calls[0]?.[0]).toMatchObject({ filterCategory: null });
    });

    it('only offers copying when a code is selected', () => {
      const onCopy = vi.fn();
      render(<Toolbar state={state()} onChange={vi.fn()} onClear={vi.fn()} onCopy={onCopy} />);
      expect(screen.queryByTestId('btn-copy-result')).not.toBeInTheDocument();

      const selected = render(
        <Toolbar
          state={state({ selectedCode: 200 })}
          onChange={vi.fn()}
          onClear={vi.fn()}
          onCopy={onCopy}
        />
      );
      expect(selected.getByTestId('btn-copy-result')).toBeInTheDocument();
      selected.getByTestId('btn-copy-result').click();
      expect(onCopy).toHaveBeenCalled();
    });
  });

  describe('Sidebar', () => {
    it('exposes the named and default export', () => {
      expect(Sidebar).toBeDefined();
      expect(SidebarDefault).toBe(Sidebar);
    });

    it('renders search, statistics and categories', () => {
      render(<Sidebar state={state()} onChange={vi.fn()} />);
      expect(screen.getByTestId('input-search')).toBeInTheDocument();
      expect(screen.getByText('Total codes:')).toBeInTheDocument();
      for (const category of CATEGORIES) {
        expect(
          screen.getByTestId(`category-${category.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}`)
        ).toBeInTheDocument();
      }
      expect(screen.queryByText('Recently Viewed')).not.toBeInTheDocument();
    });

    it('updates search and category filters, and shows recents', () => {
      const onChange = vi.fn();
      render(<Sidebar state={state({ recent: [404, 200] })} onChange={onChange} />);

      fireEvent.change(screen.getByTestId('input-search'), { target: { value: 'gateway' } });
      expect(onChange.mock.calls[0]?.[0]).toMatchObject({ query: 'gateway' });

      fireEvent.click(screen.getByTestId('category-5xx-server-error'));
      expect(onChange.mock.calls[1]?.[0]).toMatchObject({ filterCategory: '5xx Server Error' });

      expect(screen.getByText('Recently Viewed')).toBeInTheDocument();
      expect(screen.getByTestId('recent-404')).toHaveTextContent('404');
    });
  });
});
