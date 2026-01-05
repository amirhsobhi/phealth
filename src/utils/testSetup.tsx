import React from "react";
import { render, type RenderResult } from "@testing-library/react";
import { ThemeProvider } from "@mui/material";
import theme from "assets/theme";

import { Provider } from "react-redux";
import { makeStore } from "store/store";
import type { AppStore, RootState } from "store/store";

export type Props = Record<string, any>;

type CreateSetupParams = {
  component: React.ComponentType<any>;
  props?: Props;
  state?: Partial<RootState>;
};

type SetupParams = {
  props?: Props;
  state?: Partial<RootState>;
};

export type Setup = RenderResult & {
  rerenderComponent: (rerenderProps?: Props) => void;
  props?: Props;
  state?: Partial<RootState>;
  store: AppStore;
};

export type SetupFunction = (params?: SetupParams) => Setup;

export default function createSetup(params: CreateSetupParams): SetupFunction {
  const { component: Component, props: initialProps = {}, state = {} } = params;

  return ({ props, state: newState }: SetupParams = {}): Setup => {
    const finalState = { ...state, ...newState };
    const store = makeStore(finalState as Partial<RootState>);

    const combinedProps = { ...initialProps, ...props };

    const Wrapper: React.FC<Props> = (p) => (
      <Provider store={store}>
        <ThemeProvider theme={theme}>
          <Component {...p} />
        </ThemeProvider>
      </Provider>
    );

    const rendered = render(<Wrapper {...combinedProps} />);

    const rerenderComponent = (rerenderProps: Props = {}) => {
      const newProps = { ...combinedProps, ...rerenderProps };
      rendered.rerender(<Wrapper {...newProps} />);
    };

    return {
      ...rendered,
      rerenderComponent,
      props: combinedProps,
      state: finalState,
      store,
    };
  };
}
