use alloc::vec::Vec;

use stylus_sdk::alloy_primitives::{Address, U256};

use openzeppelin_stylus::token::erc20::interface::Erc20Interface;

pub trait IPortfolioReader {
    fn get_user_token_balances_batch(
        &self,
        user: Address,
        tokens: Vec<Erc20Interface>,
    ) -> Vec<U256>;
}
