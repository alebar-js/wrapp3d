import React from 'react';

type ArtworkBoundaryProps = {
  fallback: React.ReactNode;
  children?: React.ReactNode;
};

// useLoader throws when an image fails to load, which would otherwise take the
// whole canvas down with it.
class ArtworkBoundary extends React.Component<
  ArtworkBoundaryProps,
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

export default ArtworkBoundary;
